import type { SceneType } from "@/data/types";
import { Drone, type LucideIcon } from "lucide-react";

export interface SceneMeta {
  label: string;
  short: string;
  icon: LucideIcon;
  colorVar: string; // css var token name
  textClass: string;
  bgSoftClass: string;
  borderClass: string;
}

export const sceneMeta: Record<SceneType, SceneMeta> = {
  general: {
    label: "Quy trình chung",
    short: "Chung",
    icon: Drone,
    colorVar: "var(--scene-general)",
    textClass: "text-scene-general",
    bgSoftClass: "bg-scene-general/10",
    borderClass: "border-scene-general/30",
  },

};
