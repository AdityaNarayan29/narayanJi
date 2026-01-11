"use client";

import { MermaidDiagram } from "@/components/shared/MermaidDiagram";
import type { Frame } from "@/lib/types";

interface FullscreenFrameProps {
  frame: Frame;
}

export function FullscreenFrame({ frame }: FullscreenFrameProps) {
  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <MermaidDiagram
        chart={frame.mermaidCode}
        className="w-full max-w-4xl"
      />
    </div>
  );
}
