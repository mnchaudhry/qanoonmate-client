"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "@/store/store";

export const useLaunchPage = () => {
const titles = useMemo(() => ["powerful", "reliable", "dynamic", "secure", "modern"], []);
const [titleNumber, setTitleNumber] = useState(0);
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [referredBy, setReferredBy] = useState("");
const [submitting, setSubmitting] = useState(false);
const [referralLink, setReferralLink] = useState<string>("");
const dispatch = useDispatch<AppDispatch>();
const params = useSearchParams();
useEffect(() => {
    const timeoutId = setTimeout(() => {
      setTitleNumber((prev) => (prev === titles.length - 1 ? 0 : prev + 1));
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titles]);
useEffect(() => {
    const ref = params?.get("ref");
    if (ref) setReferredBy(ref);
  }, [params]);
  return { titles, titleNumber, setTitleNumber, name, setName, email, setEmail, referredBy, setReferredBy, submitting, setSubmitting, referralLink, setReferralLink, dispatch, params };
};
