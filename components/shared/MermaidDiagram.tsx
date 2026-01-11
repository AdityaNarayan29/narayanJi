"use client";

import { useEffect, useRef, useState } from "react";
import mermaid from "mermaid";

interface MermaidDiagramProps {
  chart: string;
  theme?: "dark" | "light";
  className?: string;
}

mermaid.initialize({
  startOnLoad: false,
  theme: "dark",
  themeVariables: {
    primaryColor: "#f59e0b",
    primaryTextColor: "#fafafa",
    primaryBorderColor: "#f59e0b",
    lineColor: "#a1a1aa",
    secondaryColor: "#262626",
    tertiaryColor: "#171717",
    background: "#0a0a0a",
    mainBkg: "#171717",
    nodeBorder: "#f59e0b",
    clusterBkg: "#262626",
    clusterBorder: "#3f3f46",
    titleColor: "#fafafa",
    edgeLabelBackground: "#171717",
  },
  flowchart: {
    htmlLabels: true,
    curve: "basis",
  },
});

export function MermaidDiagram({ chart, className }: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const renderDiagram = async () => {
      if (!containerRef.current) return;

      try {
        const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
        const { svg } = await mermaid.render(id, chart);
        setSvg(svg);
        setError(null);
      } catch (err) {
        console.error("Mermaid rendering error:", err);
        setError("Failed to render diagram");
      }
    };

    renderDiagram();
  }, [chart]);

  if (error) {
    return (
      <div className={`bg-red-500/10 border border-red-500/50 rounded-lg p-4 text-red-400 ${className}`}>
        {error}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`flex items-center justify-center ${className}`}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
