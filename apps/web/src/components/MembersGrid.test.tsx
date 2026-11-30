import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { DEFAULT_TEAM_SEED } from "@team/contracts";
import { MemberCard } from "./MemberCard";
import { RoleFilter } from "./RoleFilter";

describe("MemberCard (AC2)", () => {
  it("displays avatar, full name, role, short bio, skill tags, and Xem chi tiết CTA", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    const feMember = DEFAULT_TEAM_SEED.members.find((m) => m.role === "FE")!;

    render(<MemberCard member={feMember} onSelectMember={onSelect} />);

    expect(screen.getByAltText(new RegExp(feMember.fullName))).toBeInTheDocument();
    expect(screen.getByText(feMember.fullName)).toBeInTheDocument();
    expect(screen.getByText(feMember.role)).toBeInTheDocument();
    expect(screen.getByText(feMember.shortBio)).toBeInTheDocument();
    expect(screen.getByText(feMember.skills[0]!)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Xem chi tiết/i }));
    expect(onSelect).toHaveBeenCalledWith(feMember);
  });

  it("falls back to initials avatar when avatar image fails to load (Q5)", () => {
    const pmMember = DEFAULT_TEAM_SEED.members[0]!;
    render(<MemberCard member={pmMember} onSelectMember={vi.fn()} />);

    const img = screen.getByAltText(new RegExp(pmMember.fullName));
    fireEvent.error(img);

    expect(screen.getByLabelText(new RegExp(`Avatar chữ viết tắt của ${pmMember.fullName}`))).toBeInTheDocument();
  });
});

describe("RoleFilter (AC3)", () => {
  it("renders All, PM, BA, FE, BE buttons with active aria-pressed state and triggers callback", async () => {
    const user = userEvent.setup();
    const onSelectRole = vi.fn();

    render(
      <RoleFilter
        selectedRole="ALL"
        onSelectRole={onSelectRole}
        counts={{ ALL: 4, PM: 1, BA: 1, FE: 1, BE: 1 }}
      />,
    );

    const allBtn = screen.getByRole("button", { name: /All/i });
    expect(allBtn).toHaveAttribute("aria-pressed", "true");

    const baBtn = screen.getByRole("button", { name: /BA/i });
    expect(baBtn).toHaveAttribute("aria-pressed", "false");

    await user.click(baBtn);
    expect(onSelectRole).toHaveBeenCalledWith("BA");
  });
});
