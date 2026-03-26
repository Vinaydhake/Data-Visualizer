import { BarChart3 } from "lucide-react";
import { GlassCard } from "../ui/glass-card";

export function BottomLegend() {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 animate-fade-in pointer-events-none">
      <GlassCard className="py-3 px-6 rounded-full flex items-center gap-6 pointer-events-auto">
        <div className="flex items-center gap-2 mr-4 border-r border-white/10 pr-6">
          <BarChart3 className="w-4 h-4 text-muted-foreground" />
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
            GHG Intensity (MtCO₂e)
          </span>
        </div>
        
        <div className="flex items-center gap-8">
          <LegendItem color="bg-emission-low" label="Low" range="< 50" />
          <LegendItem color="bg-emission-medium" label="Medium" range="50 - 200" />
          <LegendItem color="bg-emission-high" label="High" range="200 - 1000" />
          <LegendItem color="bg-emission-very-high" label="Very High" range="> 1000" />
        </div>
      </GlassCard>
    </div>
  );
}

function LegendItem({ color, label, range }: { color: string, label: string, range: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`w-3 h-3 rounded-full ${color} shadow-[0_0_10px_currentColor] opacity-80`} />
      <div className="flex flex-col">
        <span className="text-sm font-medium text-foreground leading-none mb-1">{label}</span>
        <span className="text-[10px] text-muted-foreground leading-none">{range}</span>
      </div>
    </div>
  );
}
