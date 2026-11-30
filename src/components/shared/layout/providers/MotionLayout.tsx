"use client";
import { AnimatePresence, MotionConfig } from "motion/react";
import React, { ReactNode } from "react";

export default function MotionLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">{children}</AnimatePresence>
    </MotionConfig>
  );
}
