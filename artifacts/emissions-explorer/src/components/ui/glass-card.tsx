import { HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  glowColor?: string;
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, glowColor, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative overflow-hidden rounded-xl bg-card/60 backdrop-blur-md border border-card-border/50 p-6 transition-all duration-300",
          "hover:shadow-lg hover:border-white/10 group",
          className
        )}
        {...props}
      >
        {/* Subtle top highlight */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        
        {/* Optional glow effect on hover */}
        {glowColor && (
          <div 
            className="absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl -z-10 blur-md pointer-events-none"
            style={{ backgroundColor: glowColor, opacity: 0.15 }}
          />
        )}
        
        <div className="relative z-10">
          {children}
        </div>
      </div>
    );
  }
);
GlassCard.displayName = "GlassCard";
