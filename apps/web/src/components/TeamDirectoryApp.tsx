"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type {
  MemberDetail,
  MemberSummary,
  TeamApiClient,
  TeamInfo,
} from "@team/contracts";
import { getTeamApiClient } from "@/lib/api";
import { FooterSection } from "./FooterSection";
import { HeroSection } from "./HeroSection";
import { MemberCard } from "./MemberCard";
import { MemberDetailModal } from "./MemberDetailModal";
import {
  MembersEmptyState,
  MembersErrorState,
  MembersLoadingSkeleton,
} from "./MembersStateViews";
import { Navbar } from "./Navbar";
import { RoleFilter, type RoleFilterValue } from "./RoleFilter";

export interface TeamDirectoryAppProps {
  apiClient?: TeamApiClient;
}

export function TeamDirectoryApp({ apiClient }: TeamDirectoryAppProps) {
  const client = useMemo(() => apiClient ?? getTeamApiClient(), [apiClient]);

  const [team, setTeam] = useState<TeamInfo | null>(null);
  const [members, setMembers] = useState<MemberSummary[]>([]);
  const [selectedRole, setSelectedRole] = useState<RoleFilterValue>("ALL");
  const [isLoadingList, setIsLoadingList] = useState(true);
  const [listError, setListError] = useState<string | null>(null);

  const [selectedSummary, setSelectedSummary] = useState<MemberSummary | null>(null);
  const [memberDetail, setMemberDetail] = useState<MemberDetail | null>(null);
  const [isLoadingDetail, setIsLoadingDetail] = useState(false);
  const [detailError, setDetailError] = useState<string | null>(null);

  const loadDirectory = useCallback(async () => {
    setIsLoadingList(true);
    setListError(null);
    try {
      const [teamData, membersData] = await Promise.all([
        client.getTeam(),
        client.listMembers(),
      ]);
      setTeam(teamData);
      setMembers(membersData);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Không thể tải danh sách thành viên. Vui lòng thử lại.";
      setListError(message);
    } finally {
      setIsLoadingList(false);
    }
  }, [client]);

  useEffect(() => {
    void loadDirectory();
  }, [loadDirectory]);

  const loadMemberDetail = useCallback(
    async (member: MemberSummary) => {
      setSelectedSummary(member);
      setMemberDetail(null);
      setDetailError(null);
      setIsLoadingDetail(true);

      try {
        const detail = await client.getMemberById(member.slug);
        setMemberDetail(detail);
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Không thể tải hồ sơ chi tiết thành viên.";
        setDetailError(message);
      } finally {
        setIsLoadingDetail(false);
      }
    },
    [client],
  );

  const handleCloseModal = useCallback(() => {
    setSelectedSummary(null);
    setMemberDetail(null);
    setDetailError(null);
    setIsLoadingDetail(false);
  }, []);

  const visibleMembers = useMemo(() => {
    if (selectedRole === "ALL") return members;
    return members.filter((member) => member.role === selectedRole);
  }, [members, selectedRole]);

  const roleCounts = useMemo<Partial<Record<RoleFilterValue, number>>>(() => {
    const counts: Partial<Record<RoleFilterValue, number>> = {
      ALL: members.length,
      PM: 0,
      BA: 0,
      FE: 0,
      BE: 0,
    };
    for (const member of members) {
      counts[member.role] = (counts[member.role] ?? 0) + 1;
    }
    return counts;
  }, [members]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar teamName={team?.name} />

      <main className="flex-1">
        <HeroSection team={team} isLoading={isLoadingList} />

        <section id="members" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-600">
                Đội ngũ nòng cốt
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                4 Thành viên (PM, BA, FE, BE)
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-600 sm:text-base">
                Lọc nhanh theo vai trò hoặc nhấn vào từng thẻ để xem kinh nghiệm, dự án tiêu biểu và kênh liên hệ trực tiếp.
              </p>
            </div>
            <RoleFilter
              selectedRole={selectedRole}
              onSelectRole={setSelectedRole}
              counts={isLoadingList || listError ? undefined : roleCounts}
            />
          </div>

          {isLoadingList ? (
            <MembersLoadingSkeleton />
          ) : listError ? (
            <MembersErrorState message={listError} onRetry={() => void loadDirectory()} />
          ) : visibleMembers.length === 0 ? (
            <MembersEmptyState onReset={() => setSelectedRole("ALL")} />
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {visibleMembers.map((member) => (
                <MemberCard
                  key={member.id}
                  member={member}
                  onSelectMember={(chosen) => void loadMemberDetail(chosen)}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <FooterSection teamName={team?.name} contactEmail={team?.contactEmail} />

      <MemberDetailModal
        selectedSummary={selectedSummary}
        detail={memberDetail}
        isLoading={isLoadingDetail}
        errorMessage={detailError}
        onRetry={() => {
          if (selectedSummary) {
            void loadMemberDetail(selectedSummary);
          }
        }}
        onClose={handleCloseModal}
      />
    </div>
  );
}
