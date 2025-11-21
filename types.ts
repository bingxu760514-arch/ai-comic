export interface StoryTemplate {
  id: string;
  title: string;
  description: string;
  coverEmoji: string;
  themeColor: string;
  roleA: string;
  roleB: string;
  panels: PanelPrompt[];
}

export interface PanelPrompt {
  id: number;
  description: string; // User facing description
  promptSuffix: string; // AI instruction
}

export interface UploadedImage {
  file: File;
  previewUrl: string;
  base64: string;
  label: string; // e.g., "罗密欧", "朱丽叶"
}

export interface GeneratedPanel {
  id: number;
  imageUrl: string;
  loading: boolean;
  description: string;
}

export enum AppStep {
  DASHBOARD = 0,
  GENERATING = 1,
  RESULT = 2
}