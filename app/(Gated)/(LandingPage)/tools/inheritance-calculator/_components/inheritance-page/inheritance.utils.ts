import type { InheritanceInput, InheritanceLine, InheritanceResult, ShareBucket, ShareFraction } from "./inheritance.types";

export const formatRupees = (value: number) => `Rs ${Math.round(value).toLocaleString("en-PK")}`;

const gcd = (a: number, b: number): number => {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    const next = x % y;
    x = y;
    y = next;
  }
  return x || 1;
};

const fr = (n: number, d = 1): ShareFraction => {
  if (d < 0) return fr(-n, -d);
  const g = gcd(n, d);
  return { n: n / g, d: d / g };
};

const add = (a: ShareFraction, b: ShareFraction): ShareFraction => fr(a.n * b.d + b.n * a.d, a.d * b.d);
const sub = (a: ShareFraction, b: ShareFraction): ShareFraction => add(a, fr(-b.n, b.d));
const mul = (a: ShareFraction, b: ShareFraction): ShareFraction => fr(a.n * b.n, a.d * b.d);
const div = (a: ShareFraction, b: ShareFraction): ShareFraction => fr(a.n * b.d, a.d * b.n);
const gt = (a: ShareFraction, b: ShareFraction) => a.n * b.d > b.n * a.d;
const positive = (a: ShareFraction) => a.n > 0;
const ZERO = fr(0);
const ONE = fr(1);

const formatShare = (value: ShareFraction) => (value.n === value.d ? "The whole estate" : `${value.n}/${value.d}`);

const scaleAll = (buckets: ShareBucket[], factor: ShareFraction) => {
  for (const bucket of buckets) bucket.share = mul(bucket.share, factor);
};

const findBucket = (buckets: ShareBucket[], key: string) => buckets.find((bucket) => bucket.key === key);

export const calculateInheritance = (input: InheritanceInput): InheritanceResult => {
  const estate = Math.round(input.estate);
  const sons = Math.max(0, Math.floor(input.sons));
  const daughters = Math.max(0, Math.floor(input.daughters));
  const { spouse, father, mother } = input;
  if (estate <= 0) return { ok: false, reason: "Enter the net estate in rupees, after funeral expenses and debts." };
  if (sons + daughters + (father ? 1 : 0) + (mother ? 1 : 0) + (spouse === "none" ? 0 : 1) === 0) return { ok: false, reason: "Add at least one heir." };

  const hasChild = sons + daughters > 0;
  const buckets: ShareBucket[] = [];
  const notes: string[] = [];

  if (spouse === "husband") buckets.push({ key: "husband", label: "Husband", count: 1, share: hasChild ? fr(1, 4) : fr(1, 2) });
  if (spouse === "wife") buckets.push({ key: "wife", label: "Wife", count: 1, share: hasChild ? fr(1, 8) : fr(1, 4) });

  const spouseShare = buckets.reduce((sum, bucket) => (bucket.key === "husband" || bucket.key === "wife" ? add(sum, bucket.share) : sum), ZERO);
  const umariyyah = !hasChild && father && mother && spouse !== "none";

  if (mother) {
    const motherShare = hasChild ? fr(1, 6) : umariyyah ? mul(fr(1, 3), sub(ONE, spouseShare)) : fr(1, 3);
    buckets.push({ key: "mother", label: "Mother", count: 1, share: motherShare });
  }

  if (daughters > 0 && sons === 0) {
    buckets.push({ key: "daughters", label: daughters === 1 ? "Daughter" : `Daughters (${daughters})`, count: daughters, share: daughters === 1 ? fr(1, 2) : fr(2, 3) });
  }

  if (father && hasChild) buckets.push({ key: "father", label: "Father", count: 1, share: fr(1, 6) });

  const fixed = buckets.reduce((sum, bucket) => add(sum, bucket.share), ZERO);
  let unassigned = ZERO;

  if (gt(fixed, ONE)) {
    scaleAll(buckets, div(ONE, fixed));
    notes.push("The fixed shares were larger than the estate, so each share is reduced in the same proportion.");
  } else if (gt(sub(ONE, fixed), ZERO)) {
    const residue = sub(ONE, fixed);
    if (sons > 0) {
      const parts = sons * 2 + daughters;
      const unit = div(residue, fr(parts));
      buckets.push({ key: "sons", label: sons === 1 ? "Son" : `Sons (${sons})`, count: sons, share: mul(unit, fr(sons * 2)) });
      if (daughters > 0) buckets.push({ key: "daughters", label: daughters === 1 ? "Daughter" : `Daughters (${daughters})`, count: daughters, share: mul(unit, fr(daughters)) });
    } else if (father) {
      const fatherBucket = findBucket(buckets, "father");
      if (fatherBucket) fatherBucket.share = add(fatherBucket.share, residue);
      else buckets.push({ key: "father", label: "Father", count: 1, share: residue });
    } else {
      const blood = buckets.filter((bucket) => bucket.key !== "husband" && bucket.key !== "wife" && positive(bucket.share));
      const pool = blood.reduce((sum, bucket) => add(sum, bucket.share), ZERO);
      if (positive(pool)) {
        for (const bucket of blood) bucket.share = add(bucket.share, mul(residue, div(bucket.share, pool)));
        notes.push(spouse === "none" ? "What remained returned to the blood relatives." : "What remained after the spouse's share returned to the blood relatives.");
      } else {
        unassigned = residue;
        notes.push("Part of the estate has no heir in this calculator. A lawyer should see who else inherits.");
      }
    }
  }

  if (positive(unassigned)) buckets.push({ key: "unassigned", label: "Not assigned here", count: 1, share: unassigned });

  const raw = buckets.filter((bucket) => positive(bucket.share)).map((bucket) => ({ ...bucket, amount: Math.floor((estate * bucket.share.n) / bucket.share.d) }));
  const drift = estate - raw.reduce((sum, bucket) => sum + bucket.amount, 0);
  if (raw.length > 0) raw[raw.length - 1].amount += drift;

  const lines: InheritanceLine[] = raw.map((bucket) => ({
    label: bucket.label,
    share: formatShare(bucket.share),
    amount: bucket.amount,
    each: bucket.count > 1 ? Math.floor(bucket.amount / bucket.count) : null,
  }));

  const note = ["Hanafi shares for a Muslim estate, assuming one wife and no siblings or grandparents.", ...notes, "A will of up to one third, and a Shia estate, are outside this figure."].join(" ");
  return { ok: true, lines, note };
};
