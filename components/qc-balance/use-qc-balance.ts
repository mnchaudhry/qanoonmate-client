"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getQCBalance } from "@/store/reducers/credit-slice";
import type { AppDispatch, RootState } from "@/store/store";

export const useQCBalance = () => {
const dispatch = useDispatch<AppDispatch>();
const router = useRouter();
const { balance, loading } = useSelector((state: RootState) => state.credits);
useEffect(() => {
    dispatch(getQCBalance());
  }, [dispatch]);
  return { dispatch, router, balance, loading };
};
