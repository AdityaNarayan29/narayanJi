"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Frame } from "@/lib/types";

interface FrameNavigatorProps {
  frames: Frame[];
  currentIndex: number;
  onChange: (index: number) => void;
  showVoiceover?: boolean;
}

export function FrameNavigator({
  frames,
  currentIndex,
  onChange,
  showVoiceover = true,
}: FrameNavigatorProps) {
  const canGoPrev = currentIndex > 0;
  const canGoNext = currentIndex < frames.length - 1;

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Voiceover */}
      {showVoiceover && frames[currentIndex] && (
        <p className="text-zinc-400 text-sm text-center">
          Voiceover: &ldquo;{frames[currentIndex].voiceover}&rdquo;
        </p>
      )}

      {/* Controls */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onChange(currentIndex - 1)}
          disabled={!canGoPrev}
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>

        {/* Dots */}
        <div className="flex items-center gap-2">
          {frames.map((_, index) => (
            <button
              key={index}
              onClick={() => onChange(index)}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentIndex
                  ? "bg-amber-500"
                  : "bg-zinc-600 hover:bg-zinc-500"
              }`}
            />
          ))}
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => onChange(currentIndex + 1)}
          disabled={!canGoNext}
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
