import Image from "next/image";
import Link from "next/link";
import type React from "react";
import { cn } from "@/lib/utils";
import { COLOR_MAP, SIZE_MAP } from "./logo.constants";
import { assetUrl } from "@/lib/assets";

interface LogoProps {
  size?: "lg" | "md" | "sm";
  type?: "green" | "mini_green" | "white" | "mini_white";
  containerClassName?: string;
  className?: string;
  href?: string;
}

const Logo: React.FC<LogoProps> = ({ size = "md", type = "green", containerClassName, className, href }) => {
  const sizeClass = SIZE_MAP[size];
  const colorClass = COLOR_MAP[type];

  return (
    <Link href={href || "/"} style={{ fontFamily: "fantasy" }} className={cn("flex shrink-0", containerClassName)}>
      {type === "mini_green" || type === "mini_white" ? (
        <span
          className={cn("font-extrabold rounded-lg tracking-tight flex items-center justify-center select-none transition-colors", sizeClass, colorClass, className)}
          style={{
            letterSpacing: "0.05em",
            minWidth: size === "sm" ? 32 : size === "lg" ? 56 : 40,
            minHeight: size === "sm" ? 32 : size === "lg" ? 56 : 40,
            fontSize: size === "sm" ? "1.25rem" : size === "lg" ? "2.25rem" : "1.5rem",
          }}
        >
          <span className="font-black text-primary" style={{ fontSize: "inherit" }}>
            Q
          </span>
        </span>
      ) : (
        <Image src={assetUrl("brand/logo.png")} alt="QanoonMate" width={1598} height={227} className={cn("w-auto shrink-0 object-contain", size === "sm" ? "h-7" : size === "lg" ? "h-10" : "h-8", className)} />
      )}
    </Link>
  );
};

export default Logo;
