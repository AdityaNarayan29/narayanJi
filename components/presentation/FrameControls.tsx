"use client";

import { ChevronLeft, ChevronRight, X, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FrameControlsProps {
  currentIndex: number;
  totalFrames: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  onDownloadAll?: () => void;
  visible: boolean;
}

export function FrameControls({
  currentIndex,
  totalFrames,
  onPrev,
  onNext,
  onClose,
  onDownloadAll,
  visible,
}: FrameControlsProps) {
  if (!visible) return null;

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-sm p-4 transition-opacity">
      <div className="flex items-center justify-between max-w-md mx-auto">
        <Button
          variant="ghost"
          size="icon"
          onClick={onPrev}
          disabled={currentIndex === 0}
          className="text-white hover:bg-white/20"
        >
          <ChevronLeft className="h-8 w-8" />
        </Button>

        <span className="text-white font-medium">
          {currentIndex + 1} / {totalFrames}
        </span>

        <Button
          variant="ghost"
          size="icon"
          onClick={onNext}
          disabled={currentIndex === totalFrames - 1}
          className="text-white hover:bg-white/20"
        >
          <ChevronRight className="h-8 w-8" />
        </Button>
      </div>

      <div className="absolute bottom-4 left-4">
        {onDownloadAll && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onDownloadAll}
            className="text-zinc-400 hover:text-white"
          >
            <Download className="h-5 w-5 mr-1" />
            Download All
          </Button>
        )}
      </div>

      <div className="absolute bottom-4 right-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          className="text-zinc-400 hover:text-white"
        >
          <X className="h-5 w-5 mr-1" />
          Exit
        </Button>
      </div>
    </div>
  );
}
