"use client";

import { Flame } from "lucide-react";

interface StreakCounterProps {
  streak: number;
}

export function StreakCounter({ streak }: StreakCounterProps) {
  if (streak === 0) return null;

  return (
    <div className="flex items-center gap-2 text-orange-400">
      <Flame className="h-5 w-5" />
      <span className="font-bold">{streak}</span>
      <span className="text-sm text-zinc-400">day streak</span>
    </div>
  );
}
