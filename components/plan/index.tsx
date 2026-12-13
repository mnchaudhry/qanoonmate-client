import { usePlan } from "./use-plan";
import { Check, Coins, Zap } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { purchaseQC } from "@/store/reducers/credit-slice";
import type { IQCPackage } from "@/store/types/credits.types";
import SignInModal from "../auth/sign-in-modal";
import { listKey } from "@/utils/list-key";


const Plan = ({ plan }: { plan: IQCPackage }) => {
  const { requireAuth, showSignInModal, modalConfig, handleSignInSuccess, handleSignInCancel, dispatch, trackPricingPlanClick, trackCheckoutInitiated } = usePlan();


  const handlePurchase = async () => {
    trackPricingPlanClick({ packageName: plan.name, price: plan.price, qcAmount: plan.qcAmount, isPopular: plan.popular });

    requireAuth(
      async () => {
        try {
          const result = await dispatch(purchaseQC({ planId: plan.id })).unwrap();

          toast.success("Payment initiated successfully!");

          trackCheckoutInitiated({ planId: plan.id, packageName: plan.name, price: plan.price, qcAmount: plan.qcAmount });

          // Redirect to payment gateway
          if (result?.data?.paymentUrl) {
            window.location.href = result.data.paymentUrl;
          }
        } catch (error: any) {
          toast.error(error || "Failed to initiate payment");
        }
      },
      { customMessage: "Please sign in to purchase Qanoon Credits", showBenefits: true },
    );
  };

  return (
    <div
      className={`relative p-8 rounded-lg border shadow-sm hover:shadow-xl transition-all duration-300 ${plan.popular ? "bg-primary/5 border-primary shadow-md scale-105" : "bg-neutral !border-border"}`}
    >
      {plan.popular && <div className="absolute top-0 right-0 bg-primary text-neutral text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">POPULAR</div>}
      {plan.savings && <div className="absolute top-0 left-0 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-br-lg rounded-tl-lg">{plan.savings}</div>}

      <div className="text-center mb-6">
        <div className="flex items-center justify-center mb-2">
          <Coins className="h-6 w-6 text-primary mr-2" />
          <h3 className="font-bold text-xl">{plan.name}</h3>
        </div>

        <div className="text-4xl font-bold mb-2 text-primary">{plan.qcAmount} QC</div>

        <div className="text-2xl font-semibold mb-2">
          ${plan.price}
          <span className="text-lg text-muted-foreground"> one-time</span>
        </div>

        <p className="text-muted-foreground text-sm">{plan.description}</p>
      </div>

      <ul className="space-y-3 mb-6">
        {plan.features.map((feature: string) => (
          <li className="flex items-start" key={listKey(feature)}>
            <Check className="text-primary h-4 w-4 mr-3 mt-0.5 flex-shrink-0" />
            <span className="text-muted-foreground text-sm">{feature}</span>
          </li>
        ))}
      </ul>

      <Button className="w-full py-2.5" onClick={handlePurchase} variant={plan.popular ? "default" : "outline"}>
        <Zap className="h-4 w-4 mr-2" />
        Purchase Credits
      </Button>

      {/* Sign In Modal */}
      <SignInModal
        isOpen={showSignInModal}
        onClose={handleSignInCancel}
        onSuccess={handleSignInSuccess}
        title={modalConfig.title}
        description={modalConfig.description}
        showBenefits={modalConfig.showBenefits}
      />
    </div>
  );
};

export default Plan;
