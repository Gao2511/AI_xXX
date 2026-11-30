import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DEFAULT_TEAM_SEED } from "@team/contracts";
import { HeroSection } from "./HeroSection";

describe("HeroSection (AC1)", () => {
  it("renders team name, slogan, description, highlights, and CTA linking to #members", () => {
    render(<HeroSection team={DEFAULT_TEAM_SEED.team} isLoading={false} />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      DEFAULT_TEAM_SEED.team.name,
    );
    expect(screen.getByText(DEFAULT_TEAM_SEED.team.slogan)).toBeInTheDocument();
    expect(screen.getByText(DEFAULT_TEAM_SEED.team.description)).toBeInTheDocument();

    const membersCta = screen.getByRole("link", { name: /Khám phá 4 thành viên/i });
    expect(membersCta).toHaveAttribute("href", "#members");

    const contactCta = screen.getByRole("link", { name: /Liên hệ hợp tác/i });
    expect(contactCta).toHaveAttribute("href", `mailto:${DEFAULT_TEAM_SEED.team.contactEmail}`);
  });

  it("renders accessible loading state while team info is loading", () => {
    render(<HeroSection team={null} isLoading={true} />);
    expect(screen.getByLabelText(/Đang tải thông tin tổng quan nhóm/i)).toBeInTheDocument();
  });
});
