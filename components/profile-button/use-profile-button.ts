import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { useStateContext } from "@/context/use-state-context";
import type { AppDispatch, RootState } from "@/store/store";

export const useProfileButton = () => {
const router = useRouter();
const dispatch = useDispatch<AppDispatch>();
const { setIsBetaUser } = useStateContext();
const { user } = useSelector((state: RootState) => state.auth);
const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  return { router, dispatch, setIsBetaUser, user, isAuthenticated };
};
