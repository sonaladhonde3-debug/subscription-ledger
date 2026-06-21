import type { CategoryId } from "./types";

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  color: string; // hex, used in the chart and accents
}

export const CATEGORIES: CategoryMeta[] = [
  { id: "streaming", label: "Streaming", color: "#1A1A1A" },
  { id: "fitness", label: "Fitness", color: "#3D3D3D" },
  { id: "saas", label: "SaaS / Tools", color: "#5C5C5C" },
  { id: "music", label: "Music", color: "#7A7A7A" },
  { id: "cloud", label: "Cloud / Storage", color: "#999999" },
  { id: "news", label: "News / Reading", color: "#BCBCBC" },
  { id: "other", label: "Other", color: "#D9D9D9" },
];

export function categoryMeta(id: CategoryId): CategoryMeta {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[CATEGORIES.length - 1];
}
