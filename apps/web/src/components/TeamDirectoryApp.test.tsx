import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import {
  DEFAULT_TEAM_SEED,
  TeamApiError,
  type TeamApiClient,
} from "@team/contracts";
import { TeamDirectoryApp } from "./TeamDirectoryApp";

function createFakeClient(overrides: Partial<TeamApiClient> = {}): TeamApiClient {
  return {
    getTeam: vi.fn(async () => DEFAULT_TEAM_SEED.team),
    listMembers: vi.fn(async () => DEFAULT_TEAM_SEED.members),
    getMemberById: vi.fn(async (idOrSlug: string) => {
      const found = DEFAULT_TEAM_SEED.members.find(
        (m) => m.id === idOrSlug || m.slug === idOrSlug,
      );
      if (!found) {
        throw new TeamApiError("Không tìm thấy thành viên", 404, "MEMBER_NOT_FOUND");
      }
      return found;
    }),
    ...overrides,
  };
}

describe("TeamDirectoryApp (AC1-AC5 full flow)", () => {
  it("shows loading skeleton then renders all 4 members and supports role filtering", async () => {
    const user = userEvent.setup();
    const client = createFakeClient();

    render(<TeamDirectoryApp apiClient={client} />);

    expect(screen.getByLabelText(/Đang tải danh sách thành viên/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getAllByRole("button", { name: /Xem chi tiết/i })).toHaveLength(4);
    });

    await user.click(screen.getByRole("button", { name: /^BE/i }));
    expect(screen.getAllByRole("button", { name: /Xem chi tiết/i })).toHaveLength(1);
    expect(screen.getByText("Phạm Đức Anh")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /^All/i }));
    expect(screen.getAllByRole("button", { name: /Xem chi tiết/i })).toHaveLength(4);
  });

  it("opens member detail modal with experience, featured projects, safe contact links, and closes on Escape", async () => {
    const user = userEvent.setup();
    const client = createFakeClient();

    render(<TeamDirectoryApp apiClient={client} />);

    await waitFor(() => {
      expect(screen.getByText("Lê Quốc Bảo")).toBeInTheDocument();
    });

    await user.click(screen.getByTestId("member-card-fe"));

    const dialog = await screen.findByRole("dialog");
    expect(dialog).toBeInTheDocument();

    const modal = within(dialog);
    await waitFor(() => {
      expect(modal.getByText(/Kinh nghiệm làm việc/i)).toBeInTheDocument();
      expect(modal.getByText(/Dự án tiêu biểu/i)).toBeInTheDocument();
    });

    const linkedinLink = modal.getByRole("link", { name: /LinkedIn/i });
    expect(linkedinLink).toHaveAttribute("target", "_blank");
    expect(linkedinLink).toHaveAttribute("rel", "noopener noreferrer");

    const emailLink = modal.getByRole("link", { name: /^Email$/i });
    expect(emailLink).toHaveAttribute("href", "mailto:bao.fe@novacore-demo.example.com");

    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
  });

  it("renders friendly error fallback on API failure and recovers when clicking Thử lại", async () => {
    const user = userEvent.setup();
    const listMembers = vi
      .fn<TeamApiClient["listMembers"]>()
      .mockRejectedValueOnce(
        new TeamApiError("Máy chủ đang bảo trì tạm thời.", 500, "INTERNAL_ERROR"),
      )
      .mockResolvedValueOnce(DEFAULT_TEAM_SEED.members);

    const client = createFakeClient({ listMembers });

    render(<TeamDirectoryApp apiClient={client} />);

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent(/Máy chủ đang bảo trì tạm thời/i);

    await user.click(screen.getByRole("button", { name: /Thử lại/i }));

    await waitFor(() => {
      expect(screen.getAllByRole("button", { name: /Xem chi tiết/i })).toHaveLength(4);
    });
  });
});
