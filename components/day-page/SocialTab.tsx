"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CopyButton } from "@/components/shared/CopyButton";

interface SocialTabProps {
  social: {
    reel: string;
    youtubeTitle: string;
    youtubeDescription: string;
  };
}

export function SocialTab({ social }: SocialTabProps) {
  return (
    <div className="space-y-4">
      {/* Instagram Reel */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-base text-zinc-100">Instagram Reel</CardTitle>
          <CopyButton text={social.reel} />
        </CardHeader>
        <CardContent>
          <p className="text-sm text-zinc-300 whitespace-pre-wrap">{social.reel}</p>
        </CardContent>
      </Card>

      {/* YouTube Title */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-base text-zinc-100">YouTube Title</CardTitle>
          <CopyButton text={social.youtubeTitle} />
        </CardHeader>
        <CardContent>
          <p className="text-sm text-zinc-300">{social.youtubeTitle}</p>
        </CardContent>
      </Card>

      {/* YouTube Description */}
      <Card className="bg-zinc-900 border-zinc-800">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-base text-zinc-100">YouTube Description</CardTitle>
          <CopyButton text={social.youtubeDescription} />
        </CardHeader>
        <CardContent>
          <p className="text-sm text-zinc-300 whitespace-pre-wrap">{social.youtubeDescription}</p>
        </CardContent>
      </Card>
    </div>
  );
}
