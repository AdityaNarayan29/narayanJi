"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Status, DayFrontmatter } from "@/lib/types";
import { STATUS_CONFIG } from "@/lib/types";

interface DayPillProps {
  seriesId: string;
  day: number;
  frontmatter: DayFrontmatter | null;
}

export function DayPill({ seriesId, day, frontmatter }: DayPillProps) {
  const [status, setStatus] = useState<Status>(frontmatter?.status || "draft");

  useEffect(() => {
    // Read from localStorage on mount
    const storageKey = `status-${seriesId}-${day}`;
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed) {
          setStatus(parsed);
        }
      } catch {
        // Ignore parse errors
      }
    }
  }, [seriesId, day]);

  const config = STATUS_CONFIG[status];

  const colorClasses: Record<Status, string> = {
    draft: "border-zinc-700 text-zinc-500 hover:border-zinc-600",
    scripted: "border-orange-500/50 bg-orange-500/10 text-orange-400 hover:bg-orange-500/20",
    recorded: "border-yellow-500/50 bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500/20",
    edited: "border-blue-500/50 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20",
    posted: "border-green-500/50 bg-green-500/10 text-green-400 hover:bg-green-500/20",
  };

  return (
    <Link
      href={`/${seriesId}/${day}`}
      className={`
        inline-flex items-center justify-center
        w-10 h-10 rounded-lg border
        text-sm font-medium
        transition-colors
        ${colorClasses[status]}
      `}
    >
      {config.emoji || day}
    </Link>
  );
}
