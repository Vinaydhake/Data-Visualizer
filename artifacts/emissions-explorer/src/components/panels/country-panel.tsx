import { useGetCountryEmissionDetail } from "@workspace/api-client-react";
import { GlassCard } from "../ui/glass-card";
import { formatNumber, getIntensityColor, getIntensityTextClass } from "@/lib/utils";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar, Cell, ComposedChart, Line, ReferenceLine } from "recharts";
import { Loader2, AlertTriangle, ArrowRight, TreePine, Users, DollarSign, Activity, TrendingUp, TrendingDown, Minus, Brain } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useMemo } from "react";
import { forecastEmissions } from "@/lib/ai-ml";

interface CountryPanelProps {
  countryCode: string;
}

export function CountryPanel({ countryCode }: CountryPanelProps) {
  const { data: detail, isLoading, error } = useGetCountryEmissionDetail(countryCode);

  // ── Linear Regression Forecast (must be called before any early returns) ──
  const forecastResult = useMemo(
    () => (detail?.historicalData ? forecastEmissions(detail.historicalData, 7) : null),
    [detail?.historicalData]
  );

  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  if (error || !detail) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-muted-foreground gap-3">
        <AlertTriangle className="w-10 h-10 text-emission-high" />
        <p>Failed to load country details.</p>
      </div>
    );
  }

  const intensityColor = getIntensityColor(detail.intensityLevel);
  const intensityClass = getIntensityTextClass(detail.intensityLevel);
  const { forecastPoints, model, trend } = forecastResult!;

  return (
    <motion.div 
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 50 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="h-full flex flex-col overflow-y-auto custom-scrollbar pb-24"
    >
      {/* Header */}
      <div className="mb-6 relative">
        <div className="flex justify-between items-start mb-2">
          <h2 className="text-3xl font-display font-bold text-foreground">
            {detail.name}
          </h2>
          <div className={`px-3 py-1 rounded-full border border-current bg-background/50 text-xs font-bold uppercase tracking-wider ${intensityClass}`}>
            {detail.intensityLevel} Impact
          </div>
        </div>
        <p className="text-sm text-muted-foreground uppercase tracking-wider font-medium">
          ISO Code: {detail.countryCode}
        </p>
      </div>

      {/* Primary Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <GlassCard glowColor={intensityColor} className="p-4 flex flex-col justify-between">
          <span className="text-xs text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2">
            <Activity className="w-3 h-3" /> Total Emissions
          </span>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold font-display text-foreground">{formatNumber(detail.totalEmissions)}</span>
            <span className="text-xs text-muted-foreground font-medium">MtCO₂e</span>
          </div>
        </GlassCard>
        
        <GlassCard className="p-4 flex flex-col justify-between">
          <span className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Global Rank</span>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold font-display text-primary">#{detail.rank}</span>
          </div>
        </GlassCard>

        <GlassCard className="p-4 flex flex-col justify-between col-span-2">
          <span className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Per Capita Emissions</span>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold font-display text-foreground">{formatNumber(detail.emissionsPerCapita)}</span>
            <span className="text-xs text-muted-foreground font-medium">tCO₂e / person</span>
          </div>
        </GlassCard>
      </div>

      {/* Context Data */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        <div className="flex flex-col items-center p-3 bg-white/5 rounded-lg border border-white/5">
          <Users className="w-4 h-4 text-primary mb-2" />
          <span className="text-[10px] text-muted-foreground uppercase tracking-wider text-center">Population</span>
          <span className="text-sm font-semibold mt-1">{(detail.population / 1000000).toFixed(1)}M</span>
        </div>
        <div className="flex flex-col items-center p-3 bg-white/5 rounded-lg border border-white/5">
          <DollarSign className="w-4 h-4 text-green-400 mb-2" />
          <span className="text-[10px] text-muted-foreground uppercase tracking-wider text-center">GDP (Billion)</span>
          <span className="text-sm font-semibold mt-1">${formatNumber(detail.gdp)}</span>
        </div>
        <div className="flex flex-col items-center p-3 bg-white/5 rounded-lg border border-white/5">
          <TreePine className="w-4 h-4 text-emerald-500 mb-2" />
          <span className="text-[10px] text-muted-foreground uppercase tracking-wider text-center">Forest Cover</span>
          <span className="text-sm font-semibold mt-1">{detail.forestCoverage}%</span>
        </div>
      </div>

      {/* Historical Trend Chart */}
      <div className="mb-8">
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">Historical Trend (MtCO₂e)</h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={detail.historicalData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorEmissions" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={intensityColor} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={intensityColor} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="year" stroke="#4B5563" fontSize={10} tickMargin={8} />
              <YAxis stroke="#4B5563" fontSize={10} tickFormatter={(val) => `${val}`} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', borderRadius: '8px' }}
                itemStyle={{ color: '#fff' }}
                labelStyle={{ color: '#9CA3AF' }}
              />
              <Area 
                type="monotone" 
                dataKey="emissions" 
                stroke={intensityColor} 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorEmissions)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── AI Forecast: Linear Regression ── */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider flex items-center gap-2">
            <Brain className="w-3.5 h-3.5 text-violet-400" />
            AI Emissions Forecast
          </h3>
          <div className="flex items-center gap-2">
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-400 border border-violet-500/25 font-medium">
              Linear Regression
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/8 text-muted-foreground font-mono">
              R²&nbsp;{model.rSquared.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Trend badge */}
        <div className="flex items-center gap-2 mb-4">
          <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
            trend === "increasing"
              ? "bg-red-500/15 text-red-400 border border-red-500/25"
              : trend === "decreasing"
              ? "bg-green-500/15 text-green-400 border border-green-500/25"
              : "bg-gray-500/15 text-gray-400 border border-gray-500/25"
          }`}>
            {trend === "increasing" ? <TrendingUp className="w-3 h-3" /> : trend === "decreasing" ? <TrendingDown className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
            Emissions are {trend} at{" "}
            {Math.abs(model.slope).toFixed(0)} MtCO₂e/yr
          </div>
        </div>

        <div className="h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={forecastPoints} margin={{ top: 5, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="histGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={intensityColor} stopOpacity={0.25} />
                  <stop offset="95%" stopColor={intensityColor} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="confBand" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#A78BFA" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#A78BFA" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <XAxis dataKey="year" stroke="#4B5563" fontSize={9} tickMargin={6} />
              <YAxis stroke="#4B5563" fontSize={9} />
              <Tooltip
                contentStyle={{ backgroundColor: "#1F2937", borderColor: "#374151", borderRadius: "8px", fontSize: 11 }}
                itemStyle={{ color: "#fff" }}
                labelStyle={{ color: "#9CA3AF" }}
                formatter={(val: any, name: string) => {
                  if (val === null) return [null, name];
                  const labels: Record<string, string> = {
                    emissions: "Historical",
                    forecast: "Forecast",
                    upper: "Upper bound",
                    lower: "Lower bound",
                  };
                  return [`${val} Mt`, labels[name] ?? name];
                }}
              />
              {/* Vertical separator at last historical year */}
              <ReferenceLine
                x={detail.historicalData[detail.historicalData.length - 1].year}
                stroke="#4B5563"
                strokeDasharray="3 3"
                label={{ value: "Now", fill: "#6B7280", fontSize: 9, position: "insideTopRight" }}
              />
              {/* Confidence band (upper) */}
              <Area dataKey="upper" stroke="none" fill="url(#confBand)" connectNulls />
              {/* Historical area */}
              <Area
                type="monotone"
                dataKey="emissions"
                stroke={intensityColor}
                strokeWidth={2}
                fill="url(#histGrad)"
                connectNulls
                dot={false}
              />
              {/* Forecast line (dashed) */}
              <Line
                type="monotone"
                dataKey="forecast"
                stroke="#A78BFA"
                strokeWidth={2}
                strokeDasharray="5 3"
                dot={{ r: 3, fill: "#A78BFA", strokeWidth: 0 }}
                connectNulls
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <p className="text-[10px] text-muted-foreground mt-2 text-center">
          Dashed line = OLS linear regression forecast 2024–2030 · Shaded = confidence band
        </p>
      </div>

      {/* Sector Breakdown */}
      <div className="mb-8">
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">Sector Breakdown</h3>
        <div className="space-y-4">
          {detail.sectors.sort((a,b) => b.percentage - a.percentage).map((sector, i) => (
            <div key={sector.name}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-foreground">{sector.name}</span>
                <span className="font-mono text-muted-foreground">{sector.percentage}%</span>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full transition-all duration-1000"
                  style={{ 
                    width: `${sector.percentage}%`,
                    backgroundColor: i === 0 ? intensityColor : i === 1 ? '#38BDF8' : i === 2 ? '#A78BFA' : '#6B7280'
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Drill Down Action */}
      <Link href={`/country/${countryCode}/map`} className="mt-auto pt-4">
        <button className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-primary/20 to-primary/10 border border-primary/30 text-primary hover:from-primary/30 hover:to-primary/20 hover:border-primary/50 transition-all duration-300 flex items-center justify-between group">
          <span className="font-display font-semibold tracking-wide">Enter Map View</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
      </Link>

    </motion.div>
  );
}
