import type { ReleaseChannel } from "@/lib/enums";

export type FeatureGate = { minChannel?: ReleaseChannel; allow?: ReleaseChannel[]; deny?: ReleaseChannel[] };
