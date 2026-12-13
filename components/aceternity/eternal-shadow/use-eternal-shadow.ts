"use client";

import { type AnimationPlaybackControls, animate, useMotionValue } from "framer-motion";
import { useEffect, useId, useRef } from "react";
import type { ShadowOverlayProps } from "./eternal-shadow.types";

export const mapRange = (value: number, fromLow: number, fromHigh: number, toLow: number, toHigh: number): number => {
  if (fromLow === fromHigh) return toLow;
  const percentage = (value - fromLow) / (fromHigh - fromLow);
  return toLow + percentage * (toHigh - toLow);
};

const useInstanceId = (): string => {
  const id = useId();
  const cleanId = id.replace(/:/g, "");
  const instanceId = `shadowoverlay-${cleanId}`;
  return instanceId;
};

export const useComponent = ({ animation }: ShadowOverlayProps) => {
const id = useInstanceId();
const animationEnabled = animation && animation.scale > 0;
const feColorMatrixRef = useRef<SVGFEColorMatrixElement>(null);
const hueRotateMotionValue = useMotionValue(180);
const hueRotateAnimation = useRef<AnimationPlaybackControls | null>(null);
const displacementScale = animation ? mapRange(animation.scale, 1, 100, 20, 100) : 0;
const animationDuration = animation ? mapRange(animation.speed, 1, 100, 1000, 50) : 1;
useEffect(() => {
    if (feColorMatrixRef.current && animationEnabled) {
      if (hueRotateAnimation.current) {
        hueRotateAnimation.current.stop();
      }
      hueRotateMotionValue.set(0);
      hueRotateAnimation.current = animate(hueRotateMotionValue, 360, {
        duration: animationDuration / 25,
        repeat: Infinity,
        repeatType: "loop",
        repeatDelay: 0,
        ease: "linear",
        delay: 0,
        onUpdate: (value: number) => {
          if (feColorMatrixRef.current) {
            feColorMatrixRef.current.setAttribute("values", String(value));
          }
        },
      });

      return () => {
        if (hueRotateAnimation.current) {
          hueRotateAnimation.current.stop();
        }
      };
    }
  }, [animationEnabled, animationDuration, hueRotateMotionValue]);
  return { id, animationEnabled, feColorMatrixRef, hueRotateMotionValue, hueRotateAnimation, displacementScale, animationDuration };
};
