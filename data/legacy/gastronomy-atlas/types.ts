// Relational-style seed model. Each record references others by id so it maps 1:1 onto tables
// (cities, citations, foods, compounds, pathways, diseases, epi_observations, ...).
export type EvidenceLevel =
  | "Systematic review / meta-analysis"
  | "Randomized trial"
  | "Cohort"
  | "Case-control"
  | "Cross-sectional"
  | "Ecological"
  | "Mechanistic (animal / in vitro)"
  | "Hypothesis"
  | "Reference / regulatory"
  | "Ethnobotanical record";

export interface Citation {
  id: string;
  authors: string;
  title: string;
  source: string;
  year: number;
  url: string;
}

export interface Claim {
  id: string;
  statement: string;
  evidence: EvidenceLevel;
  population: string;
  geography: string;
  limitations: string;
  citations: string[];
}

export interface FoodLocation { name: string; kind: string; note: string }
export interface FoodEvent { name: string; season: string; note: string; verified: false; source: string }
export interface Activity { name: string; kind: string; note: string }

export interface City {
  id: string;
  name: string;
  country: string;
  region: string;
  designated: number;
  lat: number;
  lon: number;
  dailyBudgetUsd: { low: number; mid: number; high: number };
  food: { summary: string; staples: string[]; dishes: string[]; culture: string; foodIds: string[] };
  foodLocations: FoodLocation[];
  events: FoodEvent[];
  activities: Activity[];
  sources: { label: string; url: string }[];
  lastVerified: string;
}

export type BodySystem =
  | "Cardiovascular" | "Metabolic / endocrine" | "Gastrointestinal / microbiome" | "Immune / inflammatory"
  | "Neurological / cognitive" | "Musculoskeletal" | "Renal" | "Hepatic" | "Reproductive" | "Skin"
  | "Micronutrient adequacy";

export interface PhysiologyEntry {
  system: BodySystem;
  kind: "Potential benefit" | "Potential risk" | "Context-dependent";
  summary: string;
  doseContext: string;
  evidence: EvidenceLevel;
  citations: string[];
}

export interface Compound { name: string; cls: string; target: string; humanEvidence: string; evidence: EvidenceLevel }

export interface Food {
  id: string;
  name: string;
  category: string;
  traditions: string[];
  allergens: string[];
  nutrients: string[];
  fiber: string[];
  fattyAcids: string[];
  compounds: Compound[];
  mechanismPlain: string;
  mechanismTechnical: string;
  physiology: PhysiologyEntry[];
  contraindications: string[];
  preparationEffects: string[];
  fdcSearch: string;
}

export interface LifestyleFactor { domain: string; observation: string; type: "Documented practice" | "Varies widely" | "Speculative / unverified"; confounding: string }

export interface DietaryPattern {
  id: string;
  name: string;
  regions: string;
  description: string;
  foodIds: string[];
  lifestyle: LifestyleFactor[];
  claims: Claim[];
  alternatives: string[];
}

export interface EpiObservation {
  id: string;
  disease: string;
  measure: "Prevalence" | "Incidence" | "Mortality";
  standardization: "Age-standardized" | "Crude";
  geography: string;
  population: string;
  year: number | null;
  caseDefinition: string;
  value: string | null; // null = not transcribed; user enters from source
  numeric: number | null;
  unit: string;
  ci: string | null;
  sampleSize: string | null;
  citation: string;
  caveats: string[];
}

export interface Plant {
  id: string;
  common: string;
  scientific: string;
  family: string;
  parts: string;
  traditionalUse: string;
  compounds: string[];
  pharmacology: string;
  humanEvidence: string;
  evidence: EvidenceLevel;
  safety: string;
  interactions: string[];
  preparation: string;
  citations: string[];
}

export interface Transformation {
  id: string;
  name: string;
  axes: string[]; // matches lab comparison axes
  conditions: string;
  chemistry: string;
  physiology: string;
  measuredInHumans: string;
  labOnly: string;
  theory: string;
  foods: string[];
  citations: string[];
}

export interface RecipeStep { text: string; why: string }
export interface Recipe {
  id: string;
  name: string;
  tradition: string;
  provenance: string;
  adaptation: string | null;
  servings: number;
  minutes: number;
  diet: ("vegetarian" | "vegan")[];
  allergens: string[];
  goals: string[];
  ingredients: { item: string; qty: string; foodId?: string }[];
  steps: RecipeStep[];
  substitutions: string[];
  safety: string[];
  generated?: boolean;
}