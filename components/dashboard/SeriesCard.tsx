"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DayPill } from "./DayPill";
import type { Series, DayFrontmatter } from "@/lib/types";

interface SeriesCardProps {
  series: Series;
  dayStatuses: (DayFrontmatter | null)[];
}

export function SeriesCard({ series, dayStatuses }: SeriesCardProps) {
  const postedCount = dayStatuses.filter((d) => d?.status === "posted").length;

  return (
    <Card className="bg-zinc-900 border-zinc-800">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg text-zinc-100">{series.title}</CardTitle>
          <span className="text-sm text-zinc-500">
            {postedCount}/{series.totalDays} videos
          </span>
        </div>
        <CardDescription className="text-zinc-400">
          {series.description}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {dayStatuses.map((frontmatter, index) => (
            <DayPill
              key={index}
              seriesId={series.id}
              day={index + 1}
              frontmatter={frontmatter}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
