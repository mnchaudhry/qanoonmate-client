import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProfile, setToken } from "@/store/reducers/auth-slice";
import type { AppDispatch, RootState } from "@/store/store";
import { getAuth, removeAuth } from "@/utils/local-storage";

export const useAuthProvider = () => {
const dispatch = useDispatch<AppDispatch>();
const { isAuthenticated } = useSelector((state: RootState) => state.auth);
useEffect(() => {
    const authData = getAuth();
    if (authData) {
      try {
        // Set initial credentials from localStorage
        dispatch(setToken(authData.token || ""));

        // Fetch fresh profile data from server
        if (authData.user?.id) {
          dispatch(getProfile());
        }
      } catch (error) {
        console.error("Error parsing stored auth data:", error);
        removeAuth();
      }
    }
  }, [
    // Set initial credentials from localStorage
    dispatch,
  ]);
useEffect(() => {
    if (isAuthenticated) {
      const interval = setInterval(
        () => {
          dispatch(getProfile());
        },
        5 * 60 * 1000,
      ); // Refresh every 5 minutes

      return () => clearInterval(interval);
    }
  }, [isAuthenticated, dispatch]);
  return { dispatch, isAuthenticated };
};
