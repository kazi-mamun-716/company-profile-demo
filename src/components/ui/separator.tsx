"use client";

import * as React from "react";
import { cn } from "@/src/lib/utils";

interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  decorative?: boolean;
}

const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(
  ({ className, orientation = "horizontal", decorative = true, ...props }, ref) => {
    const semanticProps = !decorative ? { role: "separator", "aria-orientation": orientation } : { role: "none" };
    return (
      <div
        ref={ref}
        className={cn(
          "shrink-0 bg-border",
          orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]",
          className
        )}
        {...semanticProps}
        {...props}
      />
    );
  }
);
Separator.displayName = "Separator";

export { Separator };
