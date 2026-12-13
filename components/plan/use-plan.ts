import { useAnalytics } from "@/hooks/use-analytics";
import { useAuthGuard } from "@/hooks/use-auth-guard";
import { useAppDispatch } from "@/store/store";

export const usePlan = () => {
const { requireAuth, showSignInModal, modalConfig, handleSignInSuccess, handleSignInCancel } = useAuthGuard();
const dispatch = useAppDispatch();
const { trackPricingPlanClick, trackCheckoutInitiated } = useAnalytics();
  return { requireAuth, showSignInModal, modalConfig, handleSignInSuccess, handleSignInCancel, dispatch, trackPricingPlanClick, trackCheckoutInitiated };
};
