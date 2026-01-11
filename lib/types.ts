export type Status = "draft" | "scripted" | "recorded" | "edited" | "posted";

export interface Series {
  id: string;
  title: string;
  description: string;
  totalDays: number;
  order: number;
}

export interface DayFrontmatter {
  title: string;
  series: string;
  day: number;
  status: Status;
  publishedDate: string;
  duration: string;
  thumbnailText: string;
}

export interface Frame {
  title: string;
  voiceover: string;
  mermaidCode: string;
}

export interface DayContent {
  frontmatter: DayFrontmatter;
  script: string;
  frames: Frame[];
  social: {
    reel: string;
    youtubeTitle: string;
    youtubeDescription: string;
  };
  revision: string;
  timing: string;
  rawContent: string;
}

export interface SeriesData {
  series: Series[];
}

export interface Config {
  hashtags: {
    instagram: string;
    youtube: string;
    linkedin: string;
    twitter: string;
  };
  signOff: string;
  hookFormat: string;
  recordingChecklist: string[];
}

export const STATUS_CONFIG: Record<Status, { label: string; color: string; emoji: string }> = {
  draft: { label: "Draft", color: "zinc", emoji: "" },
  scripted: { label: "Scripted", color: "orange", emoji: "📝" },
  recorded: { label: "Recorded", color: "yellow", emoji: "🎬" },
  edited: { label: "Edited", color: "blue", emoji: "✂️" },
  posted: { label: "Posted", color: "green", emoji: "✅" },
};
