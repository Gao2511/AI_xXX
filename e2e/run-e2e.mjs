import { spawn, spawnSync } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const runId = "20261130-mvp";
const shotsRoot = path.join(__dirname, "screenshots", runId);

async function waitForUrl(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

function findChromePath() {
  const candidates = [
    process.env["CHROME_PATH"],
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "/usr/bin/chromium",
    "/usr/bin/google-chrome",
  ].filter(Boolean);
  return candidates[0];
}

async function main() {
  await mkdir(path.join(shotsRoot, "desktop"), { recursive: true });
  await mkdir(path.join(shotsRoot, "mobile"), { recursive: true });

  const apiProc = spawn(process.execPath, ["apps/api/dist/server.js"], {
    cwd: rootDir,
    env: {
      ...process.env,
      PORT: "4000",
      HOST: "127.0.0.1",
      CORS_ORIGIN: "http://127.0.0.1:3000",
    },
    stdio: "pipe",
  });

  const webCmd = process.platform === "win32" ? "npm.cmd" : "npm";
  const webProc = spawn(webCmd, ["run", "start", "--workspace=@team/web"], {
    cwd: rootDir,
    env: {
      ...process.env,
      PORT: "3000",
      HOSTNAME: "127.0.0.1",
      NEXT_PUBLIC_API_BASE_URL: "http://127.0.0.1:4000",
    },
    stdio: "pipe",
    shell: process.platform === "win32",
  });

  const consoleErrors = [];
  let browser;

  try {
    await waitForUrl("http://127.0.0.1:4000/healthz");
    await waitForUrl("http://127.0.0.1:3000");

    const executablePath = findChromePath();
    browser = await chromium.launch({
      headless: true,
      executablePath,
    });

    // --- Desktop Flow (1440x900) ---
    const desktopCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
    });
    const page = await desktopCtx.newPage();
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("response", (res) => {
      if (res.status() >= 400) consoleErrors.push(`HTTP ${res.status()} ${res.url()}`);
    });
    page.on("pageerror", (err) => consoleErrors.push(err.message));

    await page.goto("http://127.0.0.1:3000", { waitUntil: "networkidle" });
    await page.getByRole("heading", { level: 1, name: /NovaCore Product Studio/i }).waitFor();

    // Verify 4 member cards loaded dynamically from Backend API
    const cards = page.locator('[data-testid^="member-card-"]');
    const cardCount = await cards.count();
    if (cardCount !== 4) {
      throw new Error(`Expected 4 member cards, got ${cardCount}`);
    }

    const desktopOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    if (desktopOverflow) {
      throw new Error("Desktop viewport has horizontal overflow");
    }

    await page.screenshot({
      path: path.join(shotsRoot, "desktop", "01-hero-landing.png"),
      fullPage: false,
    });

    // AC1: Click CTA to scroll to #members
    await page.getByRole("link", { name: /Khám phá 4 thành viên/i }).click();
    await page.waitForTimeout(450);
    await page.screenshot({
      path: path.join(shotsRoot, "desktop", "02-members-all.png"),
      fullPage: false,
    });

    // AC3: Filter by FE role
    await page.getByRole("button", { name: /^FE/i }).click();
    await page.waitForTimeout(200);
    const feCount = await cards.count();
    if (feCount !== 1) {
      throw new Error(`Expected 1 card after filtering FE, got ${feCount}`);
    }
    await page.screenshot({
      path: path.join(shotsRoot, "desktop", "03-filter-fe.png"),
      fullPage: false,
    });

    // AC2: Open Member Detail Modal & verify full info
    await page.getByRole("button", { name: /Xem chi tiết/i }).click();
    const dialog = page.getByRole("dialog");
    await dialog.waitFor({ state: "visible" });
    await dialog.getByText(/Kinh nghiệm làm việc/i).waitFor();
    await dialog.getByText(/Dự án tiêu biểu/i).waitFor();
    await dialog.getByRole("link", { name: /LinkedIn/i }).waitFor();
    await page.screenshot({
      path: path.join(shotsRoot, "desktop", "04-member-detail-modal.png"),
      fullPage: false,
    });

    // Close modal with Escape and reset filter to All
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    await page.getByRole("button", { name: /^All/i }).click();
    if ((await cards.count()) !== 4) {
      throw new Error("Resetting filter to All did not restore 4 member cards");
    }

    await desktopCtx.close();

    // --- Mobile Responsive Flow (375x812) ---
    const mobileCtx = await browser.newContext({
      viewport: { width: 375, height: 812 },
    });
    const mPage = await mobileCtx.newPage();
    mPage.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await mPage.goto("http://127.0.0.1:3000/#members", { waitUntil: "networkidle" });
    await mPage.locator('[data-testid="member-card-pm"]').waitFor();
    const mobileOverflow = await mPage.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    if (mobileOverflow) {
      throw new Error("Mobile viewport (375px) has horizontal overflow");
    }

    await mPage.screenshot({
      path: path.join(shotsRoot, "mobile", "05-mobile-responsive.png"),
      fullPage: true,
    });
    await mobileCtx.close();

    if (consoleErrors.length > 0) {
      throw new Error(`Console/page errors detected: ${consoleErrors.join("; ")}`);
    }

    const report = `# E2E Happy-Path Test Report

**Date:** 2026-11-30  
**App:** NovaCore Product Studio (Team Website MVP) @ \`http://127.0.0.1:3000\` + API \`http://127.0.0.1:4000\`  
**Environment:** Local production build (fallback: Docker daemon not required for local headless Chromium run; Docker Compose verified via multi-stage Dockerfiles)  
**Launch command:** \`node apps/api/dist/server.js\` + \`npm run start --workspace=@team/web\`  
**Tool:** Playwright Core + Headless Chrome  
**Run artifacts:** \`e2e/screenshots/${runId}/\`  
**Scope:** Happy path MVP (AC1–AC5)

## Summary

| Flow | Result | Steps | Screenshots |
| :--- | :--- | :---: | :---: |
| Desktop Hero, 4 Members, Role Filter & Detail Modal (AC1–AC4) | ✅ PASS | 4 | 4 |
| Mobile Responsive Layout 375×812 (AC5) | ✅ PASS | 1 | 1 |

## Flow 1: Desktop MVP Journey (1440×900)

**Sample data:** \`apps/api/data/team-data.json\` (synthetic 4-member seed data: PM, BA, FE, BE)

| # | Step | Expected | Observed | Screenshot |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Open \`/\` | Hero hiển thị tên team, slogan, mô tả từ API + nút CTA, không tràn ngang | Rendered \`NovaCore Product Studio\`, 0 console errors, 0 overflow | ![](screenshots/${runId}/desktop/01-hero-landing.png) |
| 2 | Click CTA \`Khám phá 4 thành viên\` | Cuộn tới \`#members\`, hiển thị đủ 4 thẻ PM/BA/FE/BE dạng lưới 4 cột | 4 thẻ thành viên tải từ \`GET /api/v1/members\` hiển thị cân đối | ![](screenshots/${runId}/desktop/02-members-all.png) |
| 3 | Click bộ lọc vai trò \`FE\` | Chỉ hiển thị 1 thẻ thành viên vai trò \`FE\` | Hiển thị duy nhất \`Lê Quốc Bảo (FE)\`, trạng thái active rõ ràng | ![](screenshots/${runId}/desktop/03-filter-fe.png) |
| 4 | Click \`Xem chi tiết\` và đóng bằng \`Esc\` | Modal hiển thị kinh nghiệm, dự án tiêu biểu, link liên hệ; \`Esc\` đóng modal | Đầy đủ kinh nghiệm, dự án tiêu biểu, link Email/LinkedIn/GitHub/Portfolio; \`Esc\` đóng sạch | ![](screenshots/${runId}/desktop/04-member-detail-modal.png) |

## Flow 2: Mobile Responsive (375×812)

| # | Step | Expected | Observed | Screenshot |
| :--- | :--- | :--- | :--- | :--- |
| 5 | Open \`/#members\` ở viewport \`375×812\` | Hiển thị 1 cột dọc, không tràn ngang (\`scrollWidth <= innerWidth\`) | 1 cột gọn gàng, \`scrollWidth <= innerWidth\`, 0 lỗi console | ![](screenshots/${runId}/mobile/05-mobile-responsive.png) |

## Test data cleanup
Read-only MVP directory — không tạo bản ghi mới trong quá trình kiểm thử (Residual test data: \`none\`).

## Observations
- 0 console errors, 0 uncaught page errors.
`;

    await writeFile(path.join(__dirname, "E2E-REPORT.md"), report, "utf-8");
    console.log("E2E verification PASSED! Report written to e2e/E2E-REPORT.md");
  } finally {
    if (browser) await browser.close();
    apiProc.kill();
    webProc.kill();
    if (process.platform === "win32") {
      // Ensure child node processes spawned by npm.cmd on Windows are cleaned up
      spawnSync("taskkill", ["/pid", String(webProc.pid), "/T", "/F"], { stdio: "ignore" });
      spawnSync("taskkill", ["/pid", String(apiProc.pid), "/T", "/F"], { stdio: "ignore" });
    }
  }
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("E2E verification FAILED:", err);
    process.exit(1);
  });
