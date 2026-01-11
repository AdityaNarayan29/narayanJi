"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface RevisionTabProps {
  revision: string;
  title: string;
}

export function RevisionTab({ revision, title }: RevisionTabProps) {
  // Parse markdown-like bullet points
  const bulletPoints = revision
    .split("\n")
    .filter((line) => line.trim().startsWith("-"))
    .map((line) => line.trim().substring(1).trim());

  return (
    <div className="space-y-4">
      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader>
          <CardTitle className="text-base text-zinc-100">Quick Revision — {title}</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {bulletPoints.map((point, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="text-amber-500 mt-1">•</span>
                <span className="text-zinc-300">{point}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Interview one-liner */}
      <Card className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border-amber-500/30">
        <CardHeader>
          <CardTitle className="text-base text-amber-400">Interview one-liner</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-zinc-100 italic">
            &ldquo;{bulletPoints[0]}&rdquo;
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
