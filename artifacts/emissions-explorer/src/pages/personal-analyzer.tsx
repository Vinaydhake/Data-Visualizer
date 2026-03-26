import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TopNav } from "@/components/layout/top-nav";
import { GlassCard } from "@/components/ui/glass-card";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  Legend,
} from "recharts";
import {
  calculateEmissions,
  generateRecommendations,
  NATIONAL_AVERAGES,
  type EmissionsInput,
  type EmissionsBreakdown,
  type Recommendation,
} from "@/lib/emission-factors";
import {
  Users,
  Zap,
  Car,
  Utensils,
  Trash2,
  Leaf,
  TrendingDown,
  Target,
  ChevronRight,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const CATEGORY_COLORS: Record<string, string> = {
  transport: "#38BDF8",
  electricity: "#A78BFA",
  food: "#22C55E",
  waste: "#F97316",
};

const CATEGORY_ICONS: Record<string, typeof Car> = {
  transport: Car,
  electricity: Zap,
  food: Utensils,
  waste: Trash2,
};

const DEFAULT_INPUT: EmissionsInput = {
  familyMembers: 3,
  country: "india",
  monthlyKwh: 250,
  acHoursPerDay: 4,
  carKmPerWeek: 80,
  bikeKmPerWeek: 0,
  publicTransportKmPerWeek: 20,
  flightsPerYear: 2,
  avgFlightDistanceKm: 800,
  dietType: "medium-meat",
  recyclingHabit: "some",
  composting: false,
  plasticUsage: "medium",
};

function SliderInput({
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  onChange,
  color = "#38BDF8",
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit: string;
  onChange: (v: number) => void;
  color?: string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-mono font-semibold text-foreground">
          {value} {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
        style={{
          background: `linear-gradient(to right, ${color} 0%, ${color} ${pct}%, rgba(255,255,255,0.1) ${pct}%, rgba(255,255,255,0.1) 100%)`,
          accentColor: color,
        }}
      />
      <div className="flex justify-between text-[10px] text-muted-foreground/50">
        <span>{min} {unit}</span>
        <span>{max} {unit}</span>
      </div>
    </div>
  );
}

function FormSection({
  icon: Icon,
  title,
  color,
  children,
}: {
  icon: typeof Car;
  title: string;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 pb-2 border-b border-white/8">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center"
          style={{ background: color + "20", border: `1px solid ${color}40` }}
        >
          <Icon className="w-3.5 h-3.5" style={{ color }} />
        </div>
        <span className="text-sm font-semibold text-foreground">{title}</span>
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

function RecommendationCard({ rec, index }: { rec: Recommendation; index: number }) {
  const color = CATEGORY_COLORS[rec.category];
  const difficultyColor =
    rec.difficulty === "easy" ? "#22C55E" : rec.difficulty === "medium" ? "#EAB308" : "#EF4444";
  const savingTons = (rec.annualSavingKg / 1000).toFixed(2);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 }}
      className="flex gap-3 p-4 rounded-xl border border-white/8 bg-white/3 hover:bg-white/5 hover:border-white/15 transition-all duration-200 group"
    >
      <div className="text-2xl leading-none mt-0.5">{rec.icon}</div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <span className="font-semibold text-sm text-white">{rec.title}</span>
          <span
            className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded shrink-0"
            style={{ background: difficultyColor + "20", color: difficultyColor }}
          >
            {rec.difficulty}
          </span>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed mb-2">{rec.description}</p>
        <div
          className="inline-flex items-center gap-1.5 text-xs font-bold px-2 py-1 rounded-full"
          style={{ background: color + "15", color }}
        >
          <TrendingDown className="w-3 h-3" />
          Save {savingTons} tCO₂e / year
        </div>
      </div>
    </motion.div>
  );
}

const CUSTOM_TOOLTIP = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="px-3 py-2 rounded-lg border border-white/10 text-xs"
      style={{ background: "rgba(17,24,39,0.95)", backdropFilter: "blur(8px)" }}
    >
      {label && <p className="text-muted-foreground mb-1">{label}</p>}
      {payload.map((entry: any) => (
        <p key={entry.name} style={{ color: entry.color || entry.fill }} className="font-mono font-semibold">
          {entry.name}: {typeof entry.value === "number" ? entry.value.toFixed(2) : entry.value} t
        </p>
      ))}
    </div>
  );
};

export default function PersonalAnalyzer() {
  const [input, setInput] = useState<EmissionsInput>(DEFAULT_INPUT);
  const [results, setResults] = useState<EmissionsBreakdown | null>(null);
  const [recs, setRecs] = useState<Recommendation[]>([]);
  const [reductionGoal, setReductionGoal] = useState(20);
  const [calculated, setCalculated] = useState(false);

  const update = useCallback(<K extends keyof EmissionsInput>(key: K, value: EmissionsInput[K]) => {
    setInput((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleCalculate = useCallback(() => {
    const breakdown = calculateEmissions(input);
    const recommendations = generateRecommendations(input, breakdown);
    setResults(breakdown);
    setRecs(recommendations);
    setCalculated(true);
  }, [input]);

  const nationalAvg =
    NATIONAL_AVERAGES[input.country as keyof typeof NATIONAL_AVERAGES] ?? NATIONAL_AVERAGES.global;

  const pieData = results
    ? [
        { name: "Electricity", value: parseFloat(results.electricity.toFixed(2)), fill: CATEGORY_COLORS.electricity },
        { name: "Transport", value: parseFloat(results.transport.toFixed(2)), fill: CATEGORY_COLORS.transport },
        { name: "Food", value: parseFloat(results.food.toFixed(2)), fill: CATEGORY_COLORS.food },
        { name: "Waste", value: parseFloat(results.waste.toFixed(2)), fill: CATEGORY_COLORS.waste },
      ]
    : [];

  const comparisonData = results
    ? [
        { name: "You", emissions: parseFloat(results.perCapita.toFixed(2)), fill: "#38BDF8" },
        { name: input.country === "india" ? "India Avg" : "National Avg", emissions: nationalAvg, fill: "#A78BFA" },
        { name: "Global Avg", emissions: NATIONAL_AVERAGES.global, fill: "#22C55E" },
      ]
    : [];

  const goalSavingRequired = results ? (results.perCapita * reductionGoal) / 100 : 0;
  const totalRecsAnnualSaving = recs.reduce((s, r) => s + r.annualSavingKg / 1000, 0);
  const goalAchievable = totalRecsAnnualSaving >= goalSavingRequired;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <TopNav />

      {/* Page Header */}
      <div className="pt-24 pb-6 px-6 max-w-screen-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-green-500/15 border border-green-500/30 flex items-center justify-center">
              <Leaf className="w-4 h-4 text-green-400" />
            </div>
            <span className="text-xs font-semibold text-green-400 uppercase tracking-widest">Personal Impact</span>
          </div>
          <h1 className="text-3xl font-display font-bold text-white mb-2">
            Personal Emissions <span className="text-primary text-glow">Analyzer</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl text-sm">
            Calculate your household greenhouse gas footprint and receive a personalized AI-powered reduction plan with
            measurable savings targets.
          </p>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="px-6 pb-16 max-w-screen-2xl mx-auto">
        <div className={`grid gap-6 ${calculated ? "grid-cols-1 lg:grid-cols-5" : "grid-cols-1 lg:grid-cols-3"}`}>
          {/* ---- INPUT FORM ---- */}
          <motion.div layout className={calculated ? "lg:col-span-2" : "lg:col-span-3 lg:col-start-1"}>
            <GlassCard className="p-0 overflow-hidden h-full">
              <div className="px-6 py-4 border-b border-white/8 bg-white/3">
                <h2 className="text-base font-bold text-white">Lifestyle Details</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Fill in your household information to calculate your footprint
                </p>
              </div>
              <div className="p-6 space-y-8 max-h-[calc(100vh-240px)] overflow-y-auto custom-scrollbar">
                {/* Household */}
                <FormSection icon={Users} title="Household" color="#38BDF8">
                  <SliderInput
                    label="Family members"
                    value={input.familyMembers}
                    min={1}
                    max={10}
                    unit="people"
                    onChange={(v) => update("familyMembers", v)}
                    color="#38BDF8"
                  />
                  <div className="space-y-1.5">
                    <label className="text-xs text-muted-foreground">Country / Region</label>
                    <select
                      value={input.country}
                      onChange={(e) => update("country", e.target.value)}
                      className="w-full h-9 px-3 rounded-lg bg-white/5 border border-white/10 text-sm text-foreground focus:outline-none focus:border-primary/50 appearance-none cursor-pointer"
                    >
                      <option value="india">India</option>
                      <option value="usa">United States</option>
                      <option value="china">China</option>
                      <option value="eu">European Union</option>
                      <option value="global_avg">Global Average</option>
                    </select>
                  </div>
                </FormSection>

                {/* Electricity */}
                <FormSection icon={Zap} title="Energy & Electricity" color="#A78BFA">
                  <SliderInput
                    label="Monthly electricity usage"
                    value={input.monthlyKwh}
                    min={50}
                    max={1000}
                    step={10}
                    unit="kWh"
                    onChange={(v) => update("monthlyKwh", v)}
                    color="#A78BFA"
                  />
                  <SliderInput
                    label="Air conditioning usage"
                    value={input.acHoursPerDay}
                    min={0}
                    max={16}
                    unit="hrs/day"
                    onChange={(v) => update("acHoursPerDay", v)}
                    color="#A78BFA"
                  />
                </FormSection>

                {/* Transport */}
                <FormSection icon={Car} title="Transport" color="#38BDF8">
                  <SliderInput
                    label="Car travel per week"
                    value={input.carKmPerWeek}
                    min={0}
                    max={500}
                    step={5}
                    unit="km"
                    onChange={(v) => update("carKmPerWeek", v)}
                    color="#38BDF8"
                  />
                  <SliderInput
                    label="Public transport per week"
                    value={input.publicTransportKmPerWeek}
                    min={0}
                    max={200}
                    step={5}
                    unit="km"
                    onChange={(v) => update("publicTransportKmPerWeek", v)}
                    color="#38BDF8"
                  />
                  <SliderInput
                    label="Flights per year"
                    value={input.flightsPerYear}
                    min={0}
                    max={20}
                    unit="flights"
                    onChange={(v) => update("flightsPerYear", v)}
                    color="#38BDF8"
                  />
                  <SliderInput
                    label="Average flight distance"
                    value={input.avgFlightDistanceKm}
                    min={100}
                    max={12000}
                    step={100}
                    unit="km"
                    onChange={(v) => update("avgFlightDistanceKm", v)}
                    color="#38BDF8"
                  />
                </FormSection>

                {/* Food */}
                <FormSection icon={Utensils} title="Food Habits" color="#22C55E">
                  <div className="space-y-1.5">
                    <label className="text-xs text-muted-foreground">Diet type</label>
                    <div className="grid grid-cols-1 gap-1.5">
                      {[
                        { value: "vegan", label: "Vegan", sub: "No animal products" },
                        { value: "vegetarian", label: "Vegetarian", sub: "No meat or fish" },
                        { value: "low-meat", label: "Low Meat", sub: "Meat 1–2×/week" },
                        { value: "medium-meat", label: "Regular Meat", sub: "Meat 3–5×/week" },
                        { value: "high-meat", label: "High Meat", sub: "Meat daily" },
                      ].map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => update("dietType", opt.value as EmissionsInput["dietType"])}
                          className={`flex items-center justify-between px-3 py-2 rounded-lg border text-left transition-all duration-150 ${
                            input.dietType === opt.value
                              ? "border-green-500/50 bg-green-500/10 text-green-400"
                              : "border-white/8 bg-white/3 text-muted-foreground hover:border-white/20 hover:text-foreground"
                          }`}
                        >
                          <span className="text-xs font-semibold">{opt.label}</span>
                          <span className="text-[10px] opacity-70">{opt.sub}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </FormSection>

                {/* Waste */}
                <FormSection icon={Trash2} title="Waste & Lifestyle" color="#F97316">
                  <div className="space-y-1.5">
                    <label className="text-xs text-muted-foreground">Recycling habits</label>
                    <div className="flex gap-2">
                      {[
                        { value: "none", label: "None" },
                        { value: "some", label: "Some" },
                        { value: "heavy", label: "Heavy" },
                      ].map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => update("recyclingHabit", opt.value as EmissionsInput["recyclingHabit"])}
                          className={`flex-1 py-2 rounded-lg border text-xs font-semibold transition-all duration-150 ${
                            input.recyclingHabit === opt.value
                              ? "border-orange-500/50 bg-orange-500/10 text-orange-400"
                              : "border-white/8 bg-white/3 text-muted-foreground hover:border-white/20"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-muted-foreground">Plastic usage</label>
                    <div className="flex gap-2">
                      {[
                        { value: "low", label: "Low" },
                        { value: "medium", label: "Medium" },
                        { value: "high", label: "High" },
                      ].map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => update("plasticUsage", opt.value as EmissionsInput["plasticUsage"])}
                          className={`flex-1 py-2 rounded-lg border text-xs font-semibold transition-all duration-150 ${
                            input.plasticUsage === opt.value
                              ? "border-orange-500/50 bg-orange-500/10 text-orange-400"
                              : "border-white/8 bg-white/3 text-muted-foreground hover:border-white/20"
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <div
                      onClick={() => update("composting", !input.composting)}
                      className={`w-10 h-5 rounded-full relative transition-all duration-200 ${
                        input.composting ? "bg-green-500" : "bg-white/10"
                      }`}
                    >
                      <div
                        className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200 ${
                          input.composting ? "translate-x-5" : "translate-x-0.5"
                        }`}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                      I compost food/garden waste
                    </span>
                  </label>
                </FormSection>
              </div>

              {/* Calculate Button */}
              <div className="p-5 border-t border-white/8 bg-white/3">
                <button
                  onClick={handleCalculate}
                  className="w-full py-3.5 px-6 rounded-xl font-display font-bold text-sm bg-gradient-to-r from-primary to-primary/80 text-white hover:from-primary/90 hover:to-primary shadow-[0_0_24px_rgba(56,189,248,0.3)] hover:shadow-[0_0_36px_rgba(56,189,248,0.5)] transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                  Calculate My Footprint
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </GlassCard>
          </motion.div>

          {/* ---- RESULTS DASHBOARD ---- */}
          <AnimatePresence>
            {calculated && results && (
              <motion.div
                key="results"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="lg:col-span-3 space-y-5 max-h-[calc(100vh-200px)] overflow-y-auto custom-scrollbar pr-1"
              >
                {/* ---- TOTAL EMISSIONS BANNER ---- */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    {
                      label: "Total Household",
                      value: results.total.toFixed(1),
                      unit: "tCO₂e/yr",
                      color: "#38BDF8",
                      sub: `${input.familyMembers} member${input.familyMembers > 1 ? "s" : ""}`,
                    },
                    {
                      label: "Per Person",
                      value: results.perCapita.toFixed(1),
                      unit: "tCO₂e/yr",
                      color: results.perCapita > nationalAvg ? "#EF4444" : "#22C55E",
                      sub: results.perCapita > nationalAvg ? "Above average" : "Below average",
                    },
                    {
                      label: "Transport",
                      value: results.transport.toFixed(1),
                      unit: "t",
                      color: CATEGORY_COLORS.transport,
                      sub: `${((results.transport / results.total) * 100).toFixed(0)}% of total`,
                    },
                    {
                      label: "Electricity",
                      value: results.electricity.toFixed(1),
                      unit: "t",
                      color: CATEGORY_COLORS.electricity,
                      sub: `${((results.electricity / results.total) * 100).toFixed(0)}% of total`,
                    },
                  ].map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                    >
                      <GlassCard className="p-4">
                        <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-2">{stat.label}</p>
                        <div className="flex items-baseline gap-1 mb-1">
                          <span className="text-2xl font-bold font-display" style={{ color: stat.color }}>
                            {stat.value}
                          </span>
                          <span className="text-xs text-muted-foreground">{stat.unit}</span>
                        </div>
                        <p className="text-[10px] text-muted-foreground">{stat.sub}</p>
                      </GlassCard>
                    </motion.div>
                  ))}
                </div>

                {/* ---- CHARTS ROW ---- */}
                <div className="grid md:grid-cols-2 gap-4">
                  {/* Pie Chart */}
                  <GlassCard className="p-5">
                    <h3 className="text-sm font-semibold text-white mb-4">Emissions Breakdown</h3>
                    <div className="h-48">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={pieData}
                            cx="50%"
                            cy="50%"
                            innerRadius={50}
                            outerRadius={75}
                            paddingAngle={3}
                            dataKey="value"
                            isAnimationActive
                            animationBegin={0}
                            animationDuration={900}
                          >
                            {pieData.map((entry, index) => (
                              <Cell key={index} fill={entry.fill} stroke="transparent" />
                            ))}
                          </Pie>
                          <Tooltip content={<CUSTOM_TOOLTIP />} />
                          <Legend
                            iconType="circle"
                            iconSize={8}
                            formatter={(value) => (
                              <span style={{ color: "#9CA3AF", fontSize: "11px" }}>{value}</span>
                            )}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </GlassCard>

                  {/* Comparison Chart */}
                  <GlassCard className="p-5">
                    <h3 className="text-sm font-semibold text-white mb-4">vs. Averages (per capita)</h3>
                    <div className="h-48">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={comparisonData} barSize={32}>
                          <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#6B7280", fontSize: 10 }}
                          />
                          <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#6B7280", fontSize: 10 }}
                            unit=" t"
                          />
                          <Tooltip content={<CUSTOM_TOOLTIP />} />
                          <Bar dataKey="emissions" radius={[4, 4, 0, 0]} isAnimationActive animationDuration={900}>
                            {comparisonData.map((entry, index) => (
                              <Cell key={index} fill={entry.fill} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </GlassCard>
                </div>

                {/* ---- CATEGORY BAR ---- */}
                <GlassCard className="p-5">
                  <h3 className="text-sm font-semibold text-white mb-4">Category Contribution</h3>
                  <div className="space-y-3">
                    {[
                      { key: "electricity", label: "Electricity", value: results.electricity },
                      { key: "transport", label: "Transport", value: results.transport },
                      { key: "food", label: "Food", value: results.food },
                      { key: "waste", label: "Waste", value: results.waste },
                    ]
                      .sort((a, b) => b.value - a.value)
                      .map(({ key, label, value }) => {
                        const pct = (value / results.total) * 100;
                        const color = CATEGORY_COLORS[key];
                        const Icon = CATEGORY_ICONS[key];
                        return (
                          <div key={key} className="flex items-center gap-3">
                            <div
                              className="w-7 h-7 rounded-md flex items-center justify-center shrink-0"
                              style={{ background: color + "15" }}
                            >
                              <Icon className="w-3.5 h-3.5" style={{ color }} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex justify-between mb-1 text-xs">
                                <span className="text-foreground font-medium">{label}</span>
                                <span className="font-mono text-muted-foreground">
                                  {value.toFixed(2)} t ({pct.toFixed(0)}%)
                                </span>
                              </div>
                              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                <motion.div
                                  initial={{ width: 0 }}
                                  animate={{ width: `${pct}%` }}
                                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                                  className="h-full rounded-full"
                                  style={{ backgroundColor: color }}
                                />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </GlassCard>

                {/* ---- REDUCTION GOAL ---- */}
                <GlassCard className="p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <Target className="w-4 h-4 text-green-400" />
                    <h3 className="text-sm font-semibold text-white">Reduction Goal</h3>
                  </div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex-1">
                      <SliderInput
                        label="Reduction target"
                        value={reductionGoal}
                        min={5}
                        max={80}
                        step={5}
                        unit="%"
                        onChange={setReductionGoal}
                        color="#22C55E"
                      />
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-xl font-bold text-green-400">{goalSavingRequired.toFixed(2)} t</div>
                      <div className="text-[10px] text-muted-foreground">needed per person</div>
                    </div>
                  </div>
                  <div
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium"
                    style={{
                      background: goalAchievable ? "#22C55E15" : "#EF444415",
                      border: `1px solid ${goalAchievable ? "#22C55E40" : "#EF444440"}`,
                      color: goalAchievable ? "#22C55E" : "#EF4444",
                    }}
                  >
                    {goalAchievable ? (
                      <>
                        <Leaf className="w-3.5 h-3.5" /> The recommended actions below can achieve your{" "}
                        {reductionGoal}% goal! (saves {totalRecsAnnualSaving.toFixed(2)} t/yr per household)
                      </>
                    ) : (
                      <>
                        <TrendingDown className="w-3.5 h-3.5" /> Recommendations save {totalRecsAnnualSaving.toFixed(2)} t/yr —
                        consider a more aggressive lifestyle change for {reductionGoal}% reduction.
                      </>
                    )}
                  </div>
                </GlassCard>

                {/* ---- AI RECOMMENDATIONS ---- */}
                <GlassCard className="p-0 overflow-hidden">
                  <div className="px-5 py-4 border-b border-white/8 flex items-center gap-2 bg-white/3">
                    <div className="w-7 h-7 rounded-lg bg-green-500/15 border border-green-500/30 flex items-center justify-center">
                      <Sparkles className="w-3.5 h-3.5 text-green-400" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">AI Reduction Planner</h3>
                      <p className="text-[10px] text-muted-foreground">
                        Personalized actions ranked by impact — based on your specific lifestyle
                      </p>
                    </div>
                  </div>
                  <div className="p-4 space-y-2">
                    {recs.map((rec, i) => (
                      <RecommendationCard key={rec.id} rec={rec} index={i} />
                    ))}
                    {recs.length === 0 && (
                      <div className="text-center py-8 text-muted-foreground text-sm">
                        Your footprint is already quite low! Keep up the great work.
                      </div>
                    )}
                  </div>
                  <div className="px-5 py-3 border-t border-white/8 bg-white/3 text-[10px] text-muted-foreground text-center">
                    Estimates based on IPCC emission factors and peer-reviewed lifecycle data.
                  </div>
                </GlassCard>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ---- PLACEHOLDER when not yet calculated ---- */}
        {!calculated && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6 p-12 rounded-2xl border border-dashed border-white/10 flex flex-col items-center gap-4 text-center"
          >
            <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Leaf className="w-7 h-7 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-1">Your emissions dashboard will appear here</h3>
              <p className="text-muted-foreground text-sm max-w-md">
                Fill in the form on the left and click <strong>Calculate My Footprint</strong> to see your full
                breakdown, charts, and personalized reduction plan.
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-primary rotate-180 -mt-2" />
          </motion.div>
        )}
      </div>
    </div>
  );
}
