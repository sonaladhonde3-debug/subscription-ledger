import { Tv, Dumbbell, Code2, Music2, Cloud, Newspaper, MoreHorizontal, LucideIcon } from "lucide-react";
import type { CategoryId } from "@/lib/types";

const ICONS: Record<CategoryId, LucideIcon> = {
  streaming: Tv,
  fitness: Dumbbell,
  saas: Code2,
  music: Music2,
  cloud: Cloud,
  news: Newspaper,
  other: MoreHorizontal,
};

export function CategoryIcon({ id, className }: { id: CategoryId; className?: string }) {
  const Icon = ICONS[id];
  return <Icon className={className} strokeWidth={2} />;
}
