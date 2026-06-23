// Data model for the Drone Photogrammetry KTHS handbook.
// Mirrors schema in spec section 4.

export type SceneType = "general";

export interface ChecklistItem {
  id: string;
  label: string;
  required?: boolean;
  note?: string | null;
  safetyAlert?: string | null;
  legalRef?: string | null;
}

export interface Step {
  id: string;
  title: string;
  purpose?: string;
  actions?: string[];
  tools?: string[];
  commonMistakes?: string[];
  formulas?: string[];
  processingTime?: string;
  checklist: ChecklistItem[];
}

export interface Section {
  id: string;
  title: string;
  order: number;
  description?: string;
  steps: Step[];
}

export interface ModuleRecommendation {
  altitude?: string;
  pattern?: string;
  oblique?: string;
}

export interface Module {
  id: string;
  title: string;
  sceneType: SceneType;
  icon: string; // lucide icon name
  color: string; // semantic token suffix, e.g. "scene-death"
  summary: string;
  safetyWarnings: string[];
  recommendation: ModuleRecommendation;
  legalRefs?: string[];
  sections: Section[];
}

export interface GlossaryEntry {
  term: string;
  definition: string;
}

export interface DroneProfile {
  id: string;
  name: string;
  sensorWidthMm: number;
  focalLengthMm: number;
  imageWidthPx: number;
  imageHeightPx: number;
  sensorDesc: string;
}
