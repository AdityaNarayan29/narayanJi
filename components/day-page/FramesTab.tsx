"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MermaidDiagram } from "@/components/shared/MermaidDiagram";
import { FrameNavigator } from "@/components/shared/FrameNavigator";
import type { Frame } from "@/lib/types";

interface FramesTabProps {
  frames: Frame[];
  seriesId: string;
  day: number;
}

export function FramesTab({ frames, seriesId, day }: FramesTabProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" && currentIndex > 0) {
        setCurrentIndex(currentIndex - 1);
      } else if (e.key === "ArrowRight" && currentIndex < frames.length - 1) {
        setCurrentIndex(currentIndex + 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, frames.length]);

  if (frames.length === 0) {
    return (
      <div className="text-center py-12 text-zinc-500">
        No frames available
      </div>
    );
  }

  const currentFrame = frames[currentIndex];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-zinc-400">
          Frame {currentIndex + 1} of {frames.length}: {currentFrame.title}
        </div>
        <Button asChild variant="outline">
          <Link href={`/present/${seriesId}/${day}`}>
            <Maximize2 className="h-4 w-4 mr-2" />
            Fullscreen
          </Link>
        </Button>
      </div>

      {/* Diagram */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 min-h-[400px] flex items-center justify-center">
        <MermaidDiagram chart={currentFrame.mermaidCode} className="w-full" />
      </div>

      {/* Navigation */}
      <FrameNavigator
        frames={frames}
        currentIndex={currentIndex}
        onChange={setCurrentIndex}
        showVoiceover={true}
      />
    </div>
  );
}
