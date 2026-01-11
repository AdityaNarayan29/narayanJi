"use client";

import Link from "next/link";
import { Mic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/shared/CopyButton";

interface ScriptTabProps {
  script: string;
  seriesId: string;
  day: number;
}

export function ScriptTab({ script, seriesId, day }: ScriptTabProps) {
  return (
    <div className="space-y-4">
      {/* Actions */}
      <div className="flex justify-end gap-2">
        <CopyButton text={script} label="Copy Script" variant="button" />
        <Button asChild variant="outline">
          <Link href={`/teleprompter/${seriesId}/${day}`}>
            <Mic className="h-4 w-4 mr-2" />
            Teleprompter
          </Link>
        </Button>
      </div>

      {/* Script Content */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6">
        <div className="text-lg leading-relaxed text-zinc-100 whitespace-pre-wrap">
          {script}
        </div>
      </div>
    </div>
  );
}
