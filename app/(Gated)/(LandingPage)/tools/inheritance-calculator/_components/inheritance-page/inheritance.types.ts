export type Spouse = "none" | "husband" | "wife";

export type InheritanceInput = { estate: number; spouse: Spouse; sons: number; daughters: number; father: boolean; mother: boolean };

export type InheritanceLine = { label: string; share: string; amount: number; each: number | null };

export type InheritanceResult = { ok: true; lines: InheritanceLine[]; note: string } | { ok: false; reason: string };

export type ShareFraction = { n: number; d: number };

export type ShareBucket = { key: string; label: string; count: number; share: ShareFraction };
