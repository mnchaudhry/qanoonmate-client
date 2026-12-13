"use client";

import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";

export const useQCConfirmationModal = () => {
const { balance } = useSelector((state: RootState) => state.credits);
  return { balance };
};
