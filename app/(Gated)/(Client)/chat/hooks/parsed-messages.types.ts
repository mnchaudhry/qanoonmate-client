export interface ParsedDerivatives {
  references: { act: string; section: string }[];
  cases: string[];
  legalContext: string | null;
  confidence: number | null;
}
