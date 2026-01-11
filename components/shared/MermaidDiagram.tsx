"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import mermaid from "mermaid";

interface MermaidDiagramProps {
  chart: string;
  theme?: "dark" | "light";
  className?: string;
  showDownload?: boolean;
  title?: string;
}

// Initialize mermaid with vertical-friendly, high-contrast settings
mermaid.initialize({
  startOnLoad: false,
  theme: "dark",
  themeVariables: {
    // High contrast colors for social media
    primaryColor: "#f59e0b",
    primaryTextColor: "#ffffff",
    primaryBorderColor: "#f59e0b",
    lineColor: "#f59e0b",
    secondaryColor: "#1f1f1f",
    tertiaryColor: "#0a0a0a",
    background: "#0a0a0a",
    mainBkg: "#1f1f1f",
    nodeBorder: "#f59e0b",
    clusterBkg: "#1a1a1a",
    clusterBorder: "#f59e0b",
    titleColor: "#ffffff",
    edgeLabelBackground: "#0a0a0a",
    // Text styling
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
    fontSize: "14px",
  },
  flowchart: {
    htmlLabels: true,
    curve: "basis",
    rankSpacing: 60,
    nodeSpacing: 50,
    padding: 15,
    useMaxWidth: true,
  },
});

// Convert horizontal flowcharts to vertical for social media format
function convertToVertical(chart: string): string {
  // Replace graph LR (left-right) with graph TD (top-down)
  let converted = chart.replace(/graph\s+LR/gi, "graph TD");
  // Replace graph RL (right-left) with graph TD (top-down)
  converted = converted.replace(/graph\s+RL/gi, "graph TD");
  // Also handle flowchart variants
  converted = converted.replace(/flowchart\s+LR/gi, "flowchart TD");
  converted = converted.replace(/flowchart\s+RL/gi, "flowchart TD");
  return converted;
}

export function MermaidDiagram({
  chart,
  className,
  showDownload = false,
  title,
}: MermaidDiagramProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const renderDiagram = async () => {
      if (!containerRef.current) return;

      try {
        // Convert to vertical layout
        const verticalChart = convertToVertical(chart);

        const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
        const { svg: renderedSvg } = await mermaid.render(id, verticalChart);

        // Post-process SVG for better styling
        const processedSvg = renderedSvg
          // Add border-radius to all rects (nodes)
          .replace(/rx="0"/g, 'rx="8"')
          .replace(/ry="0"/g, 'ry="8"')
          // Make text slightly bolder
          .replace(/font-weight:\s*normal/g, "font-weight: 600");

        setSvg(processedSvg);
        setError(null);
      } catch (err) {
        console.error("Mermaid rendering error:", err);
        setError("Failed to render diagram");
      }
    };

    renderDiagram();
  }, [chart]);

  const downloadAsPng = useCallback(async () => {
    if (!svg) return;

    // Create a canvas with vertical aspect ratio (9:16 for reels)
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Vertical format: 1080x1920 (9:16 aspect ratio)
    canvas.width = 1080;
    canvas.height = 1920;

    // Fill background
    ctx.fillStyle = "#0a0a0a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Create image from SVG
    const img = new Image();
    const svgBlob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);

    img.onload = () => {
      // Calculate scaling to fit vertically with padding
      const padding = 100;
      const maxWidth = canvas.width - padding * 2;
      const maxHeight = canvas.height - padding * 2;

      let drawWidth = img.width;
      let drawHeight = img.height;

      // Scale to fit, prioritizing filling the vertical space
      const scaleX = maxWidth / drawWidth;
      const scaleY = maxHeight / drawHeight;
      const scale = Math.min(scaleX, scaleY, 3); // Allow up to 3x for crisp text

      drawWidth *= scale;
      drawHeight *= scale;

      // Center on canvas
      const x = (canvas.width - drawWidth) / 2;
      const y = (canvas.height - drawHeight) / 2;

      ctx.drawImage(img, x, y, drawWidth, drawHeight);

      // Download
      const link = document.createElement("a");
      link.download = `${title || "diagram"}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();

      URL.revokeObjectURL(url);
    };

    img.src = url;
  }, [svg, title]);

  if (error) {
    return (
      <div
        className={`bg-red-500/10 border border-red-500/50 rounded-lg p-4 text-red-400 ${className}`}
      >
        {error}
      </div>
    );
  }

  return (
    <div className="relative">
      {showDownload && svg && (
        <Button
          variant="ghost"
          size="icon"
          onClick={downloadAsPng}
          className="absolute top-2 right-2 z-10 bg-zinc-800/80 hover:bg-zinc-700"
          title="Download as PNG (vertical format)"
        >
          <Download className="h-4 w-4" />
        </Button>
      )}
      <div
        ref={containerRef}
        className={`flex items-center justify-center ${className}`}
        style={{
          minHeight: "400px",
        }}
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    </div>
  );
}
