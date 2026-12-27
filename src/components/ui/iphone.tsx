"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface IPhoneComponentProps {
  className?: string;
  children?: React.ReactNode;
}

export const Component = ({ className, children }: IPhoneComponentProps) => {
  return (
    <div
      className={cn(
        "relative flex justify-center h-[460px] w-[240px] border-4 border-black rounded-[2rem] bg-gradient-to-b from-gray-100 to-gray-200",
        className
      )}
      style={{
        boxShadow: "0 8px 20px rgba(0, 0, 0, 0.15)",
      }}
    >
      {/* Top Speaker / Sensor Notch */}
      <span className="pointer-events-none absolute top-0 z-30 border border-black bg-black w-20 h-2 rounded-b-xl" />

      {/* Left Volume Buttons */}
      <span className="pointer-events-none absolute -left-2 top-24 border-4 border-black h-7 w-2 rounded-md bg-gray-100" />
      <span className="pointer-events-none absolute -left-2 top-32 border-4 border-black h-7 w-2 rounded-md bg-gray-100" />

      {/* Right Power Button */}
      <span className="pointer-events-none absolute -right-2 top-24 border-4 border-black h-12 w-2 rounded-md bg-gray-100" />

      {/* Screen Viewport */}
      {children ? (
        <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[calc(2rem-4px)] bg-[#0A0A0C]">
          {children}
        </div>
      ) : null}
    </div>
  );
};

export default Component;

