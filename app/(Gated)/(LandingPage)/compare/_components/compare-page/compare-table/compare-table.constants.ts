import { Check, CircleDashed, X } from "lucide-react";
import type { CompareMark } from "../../../_content/compare.types";

export const COMPARE_MARKS = {
  yes: { icon: Check, className: "bg-primary/10 text-primary", label: "Yes" },
  partly: { icon: CircleDashed, className: "bg-secondary text-muted-foreground", label: "Partly" },
  no: { icon: X, className: "bg-secondary text-muted-foreground", label: "No" },
} satisfies Record<CompareMark, { icon: typeof Check; className: string; label: string }>;
