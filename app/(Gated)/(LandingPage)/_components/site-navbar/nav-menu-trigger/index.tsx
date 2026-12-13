import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavMenuTriggerProps {
  label: string;
  isOpen: boolean;
  isActive: boolean;
  controlsId: string;
  onHover: () => void;
  onClick: () => void;
}

const NavMenuTrigger = ({ label, isOpen, isActive, controlsId, onHover, onClick }: NavMenuTriggerProps) => (
  <button
    type="button"
    aria-expanded={isOpen}
    aria-controls={controlsId}
    onPointerEnter={onHover}
    onFocus={onHover}
    onClick={onClick}
    className={cn("inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium transition-colors", {
      "bg-secondary text-foreground": isOpen || isActive,
      "text-foreground hover:bg-secondary": !isOpen && !isActive,
    })}
  >
    {label}
    <ChevronDown className={cn("size-3.5 text-muted-foreground transition-transform duration-200", { "rotate-180": isOpen })} aria-hidden />
  </button>
);

export default NavMenuTrigger;
