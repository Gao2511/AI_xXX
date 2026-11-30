"use client";

import { useEffect, useState } from "react";
import type { TeamInfo } from "@team/contracts";
import { FooterSection } from "@/components/FooterSection";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { getTeamApiClient } from "@/lib/api";

export default function HomePage() {
  const [team, setTeam] = useState<TeamInfo | null>(null);
  const [isLoadingTeam, setIsLoadingTeam] = useState(true);

  useEffect(() => {
    let active = true;
    const client = getTeamApiClient();

    client
      .getTeam()
      .then((data) => {
        if (active) setTeam(data);
      })
      .catch(() => {
        // Fallback overview remains visible; detailed error handling added in #5
      })
      .finally(() => {
        if (active) setIsLoadingTeam(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar teamName={team?.name} />
      <main className="flex-1">
        <HeroSection team={team} isLoading={isLoadingTeam} />
        <section id="members" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold text-slate-900">Đội ngũ thành viên (PM, BA, FE, BE)</h2>
        </section>
      </main>
      <FooterSection teamName={team?.name} contactEmail={team?.contactEmail} />
    </div>
  );
}
