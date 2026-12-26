import { cn } from "@/lib/utils";

// BentoGrid adapted from the free Aceternity UI Bento Grid component.
// https://ui.aceternity.com/components/bento-grid
export function BentoGrid({ className, children, ...props }) {
  return (
    <div className={cn("grid max-w-7xl mx-auto", className)} {...props}>
      {children}
    </div>
  );
}
