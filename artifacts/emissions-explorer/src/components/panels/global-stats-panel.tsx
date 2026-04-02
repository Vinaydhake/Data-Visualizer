import { useGetGlobalStats, useGetCountryEmissions } from "@workspace/api-client-react";
import { GlassCard } from "../ui/glass-card";
import { formatNumber } from "@/lib/utils";
import { Globe2, TrendingUp, AlertCircle, Brain, Layers } from "lucide-react";
import { Link } from "wouter";
import { useMemo } from "react";
import { clusterCountries, CLUSTER_LABELS } from "@/lib/ai-ml";

export function GlobalStatsPanel() {
  const { data: stats, isLoading } = useGetGlobalStats();
  const { data: countries } = useGetCountryEmissions();

  // ── K-Means Clustering ──────────────────────────────────────
  const clusteredCountries = useMemo(() => {
    if (!countries || countries.length === 0) return [];
    const inputs = countries.map((c) => ({
      countryCode: c.countryCode,
      name: c.name,
      totalEmissions: c.totalEmissions,
      emissionsPerCapita: c.emissionsPerCapita ?? 0,
      population: c.emissionsPerCapita ? c.totalEmissions / c.emissionsPerCapita : 0,
      gdp: c.rank ? 100 / c.rank : 1,
    }));
    return clusterCountries(inputs);
  }, [countries]);

  const clusterGroups = useMemo(() => {
    const groups: Record<number, typeof clusteredCountries> = {};
    clusteredCountries.forEach((c) => {
      if (!groups[c.clusterId]) groups[c.clusterId] = [];
      groups[c.clusterId].push(c);
    });
    return Object.entries(groups)
      .sort(([a], [b]) => Number(a) - Number(b))
      .map(([id, members]) => ({ clusterId: Number(id), members }));
  }, [clusteredCountries]);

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

      {/* ── K-Means Country Clusters ── */}
      {clusterGroups.length > 0 && (
        <div className="mt-8">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-1 flex items-center gap-2">
            <Brain className="w-3.5 h-3.5 text-sky-400" />
            Country Emission Clusters
          </h3>
          <p className="text-[10px] text-muted-foreground mb-4">
            K-Means (k=4) · features: total emissions, per-capita, population, GDP proxy
          </p>
          <div className="flex flex-col gap-3">
            {clusterGroups.map(({ clusterId, members }) => {
              const meta = CLUSTER_LABELS[Math.min(clusterId, 3)];
              return (
                <div
                  key={clusterId}
                  className="rounded-xl border p-3"
                  style={{
                    borderColor: meta.color + "33",
                    backgroundColor: meta.color + "0D",
                  }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: meta.color }}
                      />
                      <span className="text-xs font-semibold" style={{ color: meta.color }}>
                        {meta.label}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-muted-foreground">
                      {members.length} {members.length === 1 ? "country" : "countries"}
                    </span>
                  </div>
                  <p className="text-[10px] text-muted-foreground mb-2">{meta.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {members.map((m) => (
                      <Link key={m.countryCode} href={`/country/${m.countryCode}`}>
                        <span className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 cursor-pointer transition-colors text-foreground/80">
                          {m.name}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
