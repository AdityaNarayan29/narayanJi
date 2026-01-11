"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Series, DayContent, Status } from "@/lib/types";
import { STATUS_CONFIG } from "@/lib/types";

interface TodayCardProps {
  series: Series;
  day: number;
  content: DayContent;
  streak: number;
}

export function TodayCard({ series, day, content, streak }: TodayCardProps) {
  const [status, setStatus] = useState<Status>(content.frontmatter.status);

  useEffect(() => {
    // Read from localStorage on mount
    const storageKey = `status-${series.id}-${day}`;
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
  }, [series.id, day]);

  const statusConfig = STATUS_CONFIG[status];

  return (
    <Card className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border-amber-500/30">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-amber-500" />
              <span className="text-sm text-amber-500 font-medium">Today</span>
            </div>
            <h2 className="text-xl font-bold text-zinc-100">
              {series.title} Day {day}
            </h2>
            <div className="flex items-center gap-3">
              <Badge
                variant="outline"
                className={`
                  ${status === "draft" ? "border-zinc-600 text-zinc-400" : ""}
                  ${status === "scripted" ? "border-orange-500 text-orange-400" : ""}
                  ${status === "recorded" ? "border-yellow-500 text-yellow-400" : ""}
                  ${status === "edited" ? "border-blue-500 text-blue-400" : ""}
                  ${status === "posted" ? "border-green-500 text-green-400" : ""}
                `}
              >
                {statusConfig.emoji} {statusConfig.label}
              </Badge>
              {streak > 0 && (
                <span className="text-sm text-orange-400">
                  {streak} day streak
                </span>
              )}
            </div>
          </div>
          <Button asChild className="bg-amber-500 hover:bg-amber-600 text-black">
            <Link href={`/${series.id}/${day}`}>
              Open
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
