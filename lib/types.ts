export type Lizard = {
  id: string;
  name: string;
  species: string;
  accent: "moss" | "sand" | "amber" | "stone";
  feedings: string[];
  sheddings: string[];
};

export type LogKind = "feeding" | "shedding";
