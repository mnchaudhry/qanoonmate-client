"use client";

import { useEffect } from "react";
import { setupInterceptors } from "@/store/api/interceptors";
import store from "@/store/store";

export const useStateProvider = () => {
useEffect(() => {
    setupInterceptors(store);
  }, []);
  return {  };
};
