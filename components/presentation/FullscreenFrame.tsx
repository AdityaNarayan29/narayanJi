"use client";

import { MermaidDiagram } from "@/components/shared/MermaidDiagram";
import type { Frame } from "@/lib/types";

interface FullscreenFrameProps {
  frame: Frame;
  showDownload?: boolean;
}

export function FullscreenFrame({ frame, showDownload = false }: FullscreenFrameProps) {
  return (
    <div className="flex-1 flex items-center justify-center p-4 md:p-8">
      {/* Vertical container optimized for 9:16 aspect ratio */}
      <div
        className="w-full h-full flex items-center justify-center"
        style={{
          maxWidth: "min(100vw, 56.25vh)", // 9:16 aspect ratio
          aspectRatio: "9/16",
        }}
      >
        <MermaidDiagram
          chart={frame.mermaidCode}
          className="w-full h-full"
          showDownload={showDownload}
          title={frame.title}
        />
      </div>
    </div>
  );
}
