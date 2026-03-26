import { useGetGlobalStats } from "@workspace/api-client-react";
import { GlassCard } from "../ui/glass-card";
import { formatNumber } from "@/lib/utils";
import { Globe2, TrendingUp, AlertCircle } from "lucide-react";
import { Link } from "wouter";

export function GlobalStatsPanel() {
  const { data: stats, isLoading } = useGetGlobalStats();

  if (isLoading || !stats) {
    return <div className="animate-pulse flex flex-col gap-4 h-full">
      <div className="h-32 bg-white/5 rounded-xl" />
      <div className="h-64 bg-white/5 rounded-xl" />
    </div>;
  }

  return (
    <div className="h-full flex flex-col overflow-y-auto custom-scrollbar pb-24 pr-2">
      <div className="mb-6 flex items-center gap-3">
        <Globe2 className="w-8 h-8 text-primary" />
        <div>
          <h2 className="text-2xl font-display font-bold text-foreground">Global Overview</h2>
          <p className="text-sm text-muted-foreground font-medium">Year {stats.year}</p>
        </div>
      </div>

      <GlassCard className="mb-6 p-5">
        <span className="text-xs text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
          Total Emissions
        </span>
        <div className="flex items-end gap-2 mb-2">
          <span className="text-4xl font-bold font-display text-white">{formatNumber(stats.totalGlobalEmissions)}</span>
          <span className="text-sm text-muted-foreground mb-1">MtCO₂e</span>
        </div>
        
        <div className={`flex items-center gap-1 text-sm font-medium mt-3 ${stats.yearOverYearChange > 0 ? 'text-emission-very-high' : 'text-emission-low'}`}>
          <TrendingUp className={`w-4 h-4 ${stats.yearOverYearChange < 0 && 'rotate-180'}`} />
          {stats.yearOverYearChange > 0 ? '+' : ''}{stats.yearOverYearChange}% vs last year
        </div>
      </GlassCard>

      <div className="mb-6">
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
          <AlertCircle className="w-4 h-4" /> Top Emitters
        </h3>
        <div className="flex flex-col gap-3">
          {stats.topEmitters.map((emitter, idx) => (
            <Link key={emitter.countryCode} href={`/country/${emitter.countryCode}`}>
              <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-transparent hover:border-white/10 transition-colors cursor-pointer group">
                <div className="flex items-center gap-3">
                  <span className="text-muted-foreground font-mono text-xs w-4">{idx + 1}.</span>
                  <span className="text-foreground font-medium group-hover:text-primary transition-colors">{emitter.name}</span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-sm font-mono">{formatNumber(emitter.emissions)}</span>
                  <span className="text-[10px] text-muted-foreground">{emitter.percentage}% of global</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">Global Sectors</h3>
        <div className="space-y-4">
          {stats.sectorBreakdown.map((sector) => (
            <div key={sector.name}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-foreground">{sector.name}</span>
                <span className="font-mono text-muted-foreground">{sector.percentage}%</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full bg-primary/60"
                  style={{ width: `${sector.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
