"use client";

import { useMemo, useState } from "react";
import type { Spouse } from "../inheritance.types";
import { calculateInheritance } from "../inheritance.utils";

const digits = (value: string) => value.replace(/[^0-9]/g, "");

export const useInheritanceCalculator = () => {
  const [rawEstate, setRawEstate] = useState("1000000");
  const [spouse, setSpouse] = useState<Spouse>("wife");
  const [rawSons, setRawSons] = useState("1");
  const [rawDaughters, setRawDaughters] = useState("1");
  const [father, setFather] = useState(false);
  const [mother, setMother] = useState(false);

  const estate = Number(digits(rawEstate)) || 0;
  const sons = Number(digits(rawSons)) || 0;
  const daughters = Number(digits(rawDaughters)) || 0;
  const result = useMemo(() => calculateInheritance({ estate, spouse, sons, daughters, father, mother }), [estate, spouse, sons, daughters, father, mother]);

  return {
    displayEstate: estate ? estate.toLocaleString("en-PK") : "",
    onEstateChange: (value: string) => setRawEstate(digits(value)),
    spouse,
    setSpouse,
    sons: rawSons,
    daughters: rawDaughters,
    onSonsChange: (value: string) => setRawSons(digits(value).slice(0, 2)),
    onDaughtersChange: (value: string) => setRawDaughters(digits(value).slice(0, 2)),
    father,
    mother,
    toggleFather: () => setFather((current) => !current),
    toggleMother: () => setMother((current) => !current),
    result,
  };
};
