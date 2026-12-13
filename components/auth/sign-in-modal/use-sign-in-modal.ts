"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "@/store/store";

export const useSignInModal = () => {
const dispatch = useDispatch<AppDispatch>();
const router = useRouter();
const { isLoading, error } = useSelector((state: RootState) => state.auth);
const [formData, setFormData] = useState({ email: "", password: "" });
const [showPassword, setShowPassword] = useState(false);
const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  return { dispatch, router, isLoading, error, formData, setFormData, showPassword, setShowPassword, formErrors, setFormErrors };
};
