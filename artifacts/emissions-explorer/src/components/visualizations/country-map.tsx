import { memo, useMemo, useState, useCallback, useRef } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  ZoomableGroup,
} from "react-simple-maps";
import { useGetStateEmissions, useGetCityEmissions } from "@workspace/api-client-react";
import { getIntensityColor } from "@/lib/utils";
import { Loader2, Users, Activity, Zap, Layers } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Derive intensity level from total emissions (MtCO₂e) so the colour always
 * reflects the actual magnitude — not stale hardcoded labels in the data.
 * Thresholds tuned so Indian cities (5–42 Mt) and global megacities are both graded correctly.
 */
function cityIntensityFromEmissions(emissions: number): "low" | "medium" | "high" | "very-high" {
  if (emissions >= 30) return "very-high";
  if (emissions >= 15) return "high";
  if (emissions >= 8) return "medium";
  return "low";
}

// India states GeoJSON with state name property "NAME_1"
const INDIA_GEOJSON_URL =
  "https://raw.githubusercontent.com/geohacker/india/master/state/india_state.geojson";

// World atlas for non-India countries
const WORLD_ATLAS_URL =
  "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// Map GeoJSON state names → our state codes
const INDIA_STATE_NAME_TO_CODE: Record<string, string> = {
  "Andhra Pradesh": "AP",
  "Arunachal Pradesh": "AR",
  Assam: "AS",
  Bihar: "BR",
  Chhattisgarh: "CH",
  Goa: "GA",
  Gujarat: "GJ",
  Haryana: "HR",
  "Himachal Pradesh": "HP",
  "Jammu and Kashmir": "JK",
  "Jammu & Kashmir": "JK",
  Jharkhand: "JH",
  Karnataka: "KA",
  Kerala: "KL",
  "Madhya Pradesh": "MP",
  Maharashtra: "MH",
  Manipur: "MN",
  Meghalaya: "ML",
  Mizoram: "MZ",
  Nagaland: "NL",
  Odisha: "OR",
  Punjab: "PB",
  Rajasthan: "RJ",
  Sikkim: "SK",
  "Tamil Nadu": "TN",
  Telangana: "TS",
  Tripura: "TR",
  "Uttar Pradesh": "UP",
  Uttarakhand: "UK",
  "West Bengal": "WB",
  Delhi: "DL",
  "NCT of Delhi": "DL",
};

interface TooltipState {
  x: number;
  y: number;
  visible: boolean;
  data: {
    name: string;
    totalEmissions: number;
    population: number;
    emissionsPerCapita: number;
    intensityLevel: string;
    sectors: { name: string; percentage: number; amount: number }[];
  } | null;
}

interface CountryMapProps {
  countryCode: string;
  onStateClick?: (stateCode: string, stateName: string) => void;
}

// ---- INDIA MAP ----
const IndiaMap = memo(({ onStateClick }: { countryCode: string; onStateClick?: (code: string, name: string) => void }) => {
  const { data: statesData, isLoading } = useGetStateEmissions("IND");
  const [tooltip, setTooltip] = useState<TooltipState>({ x: 0, y: 0, visible: false, data: null });
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const statesByCode = useMemo(() => {
    const map: Record<string, typeof statesData[0]> = {};
    if (statesData) statesData.forEach((s) => (map[s.stateCode] = s));
    return map;
  }, [statesData]);

  const statesByName = useMemo(() => {
    const map: Record<string, typeof statesData[0]> = {};
    if (statesData) {
      statesData.forEach((s) => {
        Object.entries(INDIA_STATE_NAME_TO_CODE).forEach(([geoName, code]) => {
          if (code === s.stateCode) map[geoName] = s;
        });
      });
    }
    return map;
  }, [statesData]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setTooltip((prev) => ({ ...prev, x: e.clientX - rect.left, y: e.clientY - rect.top }));
    }
  }, []);

  if (isLoading) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="w-full h-full relative" onMouseMove={handleMouseMove}>
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{ scale: 1100, center: [82, 22] }}
        className="w-full h-full outline-none"
        style={{ background: "transparent" }}
      >
        <Geographies geography={INDIA_GEOJSON_URL}>
          {({ geographies }) =>
            geographies.map((geo) => {
              const geoName: string =
                geo.properties.NAME_1 ||
                geo.properties.ST_NM ||
                geo.properties.state_name ||
                "";
              const stateCode = INDIA_STATE_NAME_TO_CODE[geoName];
              const stateData = stateCode ? statesByCode[stateCode] : statesByName[geoName];
              const isHovered = hoveredState === (stateCode || geoName);
              const baseColor = stateData
                ? getIntensityColor(stateData.intensityLevel)
                : "#374151";
              const r = parseInt(baseColor.slice(1, 3), 16);
              const g = parseInt(baseColor.slice(3, 5), 16);
              const b = parseInt(baseColor.slice(5, 7), 16);
              const fillOpacity = isHovered ? 0.85 : 0.55;
              const fill = `rgba(${r},${g},${b},${fillOpacity})`;

              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill={fill}
                  stroke={isHovered ? baseColor : "rgba(255,255,255,0.15)"}
                  strokeWidth={isHovered ? 2 : 0.5}
                  style={{
                    default: { outline: "none", cursor: stateData ? "pointer" : "default", transition: "all 0.2s" },
                    hover: { outline: "none" },
                    pressed: { outline: "none" },
                  }}
                  onMouseEnter={() => {
                    setHoveredState(stateCode || geoName);
                    if (stateData) {
                      setTooltip((prev) => ({
                        ...prev,
                        visible: true,
                        data: {
                          name: stateData.name,
                          totalEmissions: stateData.totalEmissions,
                          population: stateData.population,
                          emissionsPerCapita: stateData.emissionsPerCapita,
                          intensityLevel: stateData.intensityLevel,
                          sectors: stateData.sectors,
                        },
                      }));
                    }
                  }}
                  onMouseLeave={() => {
                    setHoveredState(null);
                    setTooltip((prev) => ({ ...prev, visible: false, data: null }));
                  }}
                  onClick={() => {
                    if (stateData && onStateClick) {
                      onStateClick(stateData.stateCode, stateData.name);
                    }
                  }}
                />
              );
            })
          }
        </Geographies>
      </ComposableMap>

      {/* Tooltip */}
      <AnimatePresence>
        {tooltip.visible && tooltip.data && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.15 }}
            className="absolute pointer-events-none z-50"
            style={{
              left: tooltip.x + 16,
              top: tooltip.y - 20,
              maxWidth: 260,
            }}
          >
            <StateTooltip data={tooltip.data} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Vignette */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_80px_rgba(11,15,25,0.9)]" />
    </div>
  );
});
IndiaMap.displayName = "IndiaMap";

// ---- STATE CITY MAP ----
const StateCityMap = memo(({
  countryCode,
  stateCode,
}: {
  countryCode: string;
  stateCode: string;
}) => {
  const { data: citiesData, isLoading } = useGetCityEmissions(countryCode, stateCode);
  const [tooltip, setTooltip] = useState<TooltipState>({ x: 0, y: 0, visible: false, data: null });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setTooltip((prev) => ({ ...prev, x: e.clientX - rect.left, y: e.clientY - rect.top }));
    }
  }, []);

  if (isLoading) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  if (!citiesData || citiesData.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center flex-col gap-4 text-center px-8">
        <Layers className="w-12 h-12 text-muted-foreground" />
        <div>
          <p className="text-foreground font-semibold">No city data available</p>
          <p className="text-muted-foreground text-sm mt-1">City-level data for this state is not yet available.</p>
        </div>
      </div>
    );
  }

  // Use India map base for Indian states
  const isIndia = countryCode === "IND";
  const mapGeoUrl = isIndia ? INDIA_GEOJSON_URL : WORLD_ATLAS_URL;

  // Find city coords bounds to compute center/zoom
  const lats = citiesData.map((c) => c.latitude);
  const lngs = citiesData.map((c) => c.longitude);
  const centerLat = (Math.min(...lats) + Math.max(...lats)) / 2;
  const centerLng = (Math.min(...lngs) + Math.max(...lngs)) / 2;
  const latSpan = Math.max(...lats) - Math.min(...lats);
  const lngSpan = Math.max(...lngs) - Math.min(...lngs);
  const scale = Math.max(800, Math.min(4000, 30000 / Math.max(latSpan, lngSpan, 1)));

  return (
    <div ref={containerRef} className="w-full h-full relative" onMouseMove={handleMouseMove}>
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{ scale, center: [centerLng, centerLat] }}
        className="w-full h-full outline-none"
        style={{ background: "transparent" }}
      >
        {isIndia && (
          <Geographies geography={mapGeoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="rgba(30,41,59,0.4)"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth={0.5}
                  style={{
                    default: { outline: "none" },
                    hover: { outline: "none" },
                    pressed: { outline: "none" },
                  }}
                />
              ))
            }
          </Geographies>
        )}

        {citiesData.map((city) => {
          const derivedIntensity = cityIntensityFromEmissions(city.estimatedEmissions);
          const color = getIntensityColor(derivedIntensity);
          const size = Math.max(6, Math.min(24, Math.sqrt(city.estimatedEmissions) * 1.2));
          return (
            <Marker key={city.cityId} coordinates={[city.longitude, city.latitude]}>
              <g
                className="cursor-pointer"
                onMouseEnter={() =>
                  setTooltip((prev) => ({
                    ...prev,
                    visible: true,
                    data: {
                      name: city.name,
                      totalEmissions: city.estimatedEmissions,
                      population: city.population,
                      emissionsPerCapita: parseFloat((city.estimatedEmissions * 1e6 / city.population).toFixed(2)),
                      intensityLevel: derivedIntensity,
                      sectors: city.sectors,
                    },
                  }))
                }
                onMouseLeave={() =>
                  setTooltip((prev) => ({ ...prev, visible: false, data: null }))
                }
              >
                {/* Glow ring */}
                <circle r={size * 1.8} fill={color} fillOpacity={0.08} />
                <circle r={size * 1.2} fill={color} fillOpacity={0.15} />
                {/* Main bubble */}
                <circle r={size} fill={color} fillOpacity={0.7} stroke={color} strokeWidth={1.5} />
                <circle r={size * 0.35} fill="#fff" fillOpacity={0.9} />
                {/* Label */}
                <text
                  textAnchor="middle"
                  y={-size - 6}
                  fontSize={9}
                  fontWeight="bold"
                  fill="white"
                  style={{ filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.9))", fontFamily: "Inter, sans-serif" }}
                >
                  {city.name}
                </text>
                <text
                  textAnchor="middle"
                  y={-size - 17}
                  fontSize={7.5}
                  fill={color}
                  style={{ filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.9))", fontFamily: "monospace" }}
                >
                  {city.estimatedEmissions} Mt
                </text>
              </g>
            </Marker>
          );
        })}
      </ComposableMap>

      {/* Tooltip */}
      <AnimatePresence>
        {tooltip.visible && tooltip.data && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.15 }}
            className="absolute pointer-events-none z-50"
            style={{ left: tooltip.x + 16, top: tooltip.y - 20, maxWidth: 260 }}
          >
            <CityTooltip data={tooltip.data} />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_80px_rgba(11,15,25,0.9)]" />
    </div>
  );
});
StateCityMap.displayName = "StateCityMap";

// ---- GENERIC MARKER MAP (non-India countries) ----
const MarkerMap = memo(({ countryCode, onStateClick }: CountryMapProps) => {
  const { data: statesData, isLoading } = useGetStateEmissions(countryCode);
  const [tooltip, setTooltip] = useState<TooltipState>({ x: 0, y: 0, visible: false, data: null });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setTooltip((prev) => ({ ...prev, x: e.clientX - rect.left, y: e.clientY - rect.top }));
    }
  }, []);

  if (isLoading) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  const center: [number, number] = statesData && statesData.length > 0
    ? [
        statesData.reduce((s, d) => s + d.longitude, 0) / statesData.length,
        statesData.reduce((s, d) => s + d.latitude, 0) / statesData.length,
      ]
    : [0, 20];

  return (
    <div ref={containerRef} className="w-full h-full relative" onMouseMove={handleMouseMove}>
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{ scale: 600, center }}
        className="w-full h-full outline-none"
        style={{ background: "transparent" }}
      >
        <ZoomableGroup center={center} zoom={1} minZoom={0.5} maxZoom={8}>
          <Geographies geography={WORLD_ATLAS_URL}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="rgba(30,41,59,0.5)"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth={0.5}
                  style={{
                    default: { outline: "none" },
                    hover: { outline: "none" },
                    pressed: { outline: "none" },
                  }}
                />
              ))
            }
          </Geographies>

          {statesData?.map((state) => {
            const color = getIntensityColor(state.intensityLevel);
            const size = Math.max(6, Math.min(22, Math.sqrt(state.totalEmissions) * 0.5));
            return (
              <Marker key={state.stateCode} coordinates={[state.longitude, state.latitude]}>
                <g
                  className="cursor-pointer"
                  onMouseEnter={() =>
                    setTooltip((prev) => ({
                      ...prev,
                      visible: true,
                      data: {
                        name: state.name,
                        totalEmissions: state.totalEmissions,
                        population: state.population,
                        emissionsPerCapita: state.emissionsPerCapita,
                        intensityLevel: state.intensityLevel,
                        sectors: state.sectors,
                      },
                    }))
                  }
                  onMouseLeave={() =>
                    setTooltip((prev) => ({ ...prev, visible: false, data: null }))
                  }
                  onClick={() => onStateClick?.(state.stateCode, state.name)}
                >
                  <circle r={size * 1.8} fill={color} fillOpacity={0.08} />
                  <circle r={size} fill={color} fillOpacity={0.65} stroke={color} strokeWidth={1.5} />
                  <circle r={size * 0.3} fill="#fff" />
                  <text
                    textAnchor="middle"
                    y={-size - 5}
                    fontSize={8}
                    fontWeight="bold"
                    fill="white"
                    style={{ filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.9))", fontFamily: "Inter,sans-serif" }}
                  >
                    {state.name}
                  </text>
                  <text
                    textAnchor="middle"
                    y={-size - 15}
                    fontSize={7}
                    fill={color}
                    style={{ filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.9))", fontFamily: "monospace" }}
                  >
                    {state.totalEmissions} Mt
                  </text>
                </g>
              </Marker>
            );
          })}
        </ZoomableGroup>
      </ComposableMap>

      <AnimatePresence>
        {tooltip.visible && tooltip.data && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.15 }}
            className="absolute pointer-events-none z-50"
            style={{ left: tooltip.x + 16, top: tooltip.y - 20, maxWidth: 260 }}
          >
            <StateTooltip data={tooltip.data} />
          </motion.div>
        )}
      </AnimatePresence>
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_80px_rgba(11,15,25,0.9)]" />
    </div>
  );
});
MarkerMap.displayName = "MarkerMap";

// ---- TOOLTIP COMPONENTS ----
function StateTooltip({ data }: { data: NonNullable<TooltipState["data"]> }) {
  const color = getIntensityColor(data.intensityLevel);
  return (
    <div
      className="rounded-xl border border-white/10 shadow-2xl overflow-hidden text-white text-sm"
      style={{ background: "rgba(17,24,39,0.92)", backdropFilter: "blur(12px)" }}
    >
      <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between gap-3">
        <span className="font-bold text-base">{data.name}</span>
        <span
          className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
          style={{ background: color + "30", color, border: `1px solid ${color}50` }}
        >
          {data.intensityLevel}
        </span>
      </div>
      <div className="px-4 py-3 space-y-2">
        <div className="flex items-center justify-between gap-6">
          <span className="flex items-center gap-1.5 text-gray-400 text-xs"><Activity className="w-3 h-3" />Total Emissions</span>
          <span className="font-mono font-bold" style={{ color }}>{data.totalEmissions} MtCO₂e</span>
        </div>
        <div className="flex items-center justify-between gap-6">
          <span className="flex items-center gap-1.5 text-gray-400 text-xs"><Users className="w-3 h-3" />Population</span>
          <span className="font-mono font-semibold text-white">
            {data.population >= 1e6 ? `${(data.population / 1e6).toFixed(1)}M` : `${(data.population / 1e3).toFixed(0)}K`}
          </span>
        </div>
        <div className="flex items-center justify-between gap-6">
          <span className="flex items-center gap-1.5 text-gray-400 text-xs"><Zap className="w-3 h-3" />Per Capita</span>
          <span className="font-mono font-semibold text-white">{data.emissionsPerCapita} tCO₂e</span>
        </div>
        {data.sectors.length > 0 && (
          <div className="pt-2 border-t border-white/10">
            <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-2">Top Sectors</p>
            {data.sectors.slice(0, 3).map((s) => (
              <div key={s.name} className="flex items-center gap-2 mb-1">
                <div className="text-[10px] text-gray-400 w-20 truncate">{s.name}</div>
                <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${s.percentage}%`, backgroundColor: color }}
                  />
                </div>
                <div className="text-[10px] font-mono text-gray-300 w-8 text-right">{s.percentage}%</div>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="px-4 py-2 border-t border-white/10 bg-white/5">
        <p className="text-[10px] text-center text-gray-500">Click to explore cities →</p>
      </div>
    </div>
  );
}

function CityTooltip({ data }: { data: NonNullable<TooltipState["data"]> }) {
  const color = getIntensityColor(data.intensityLevel);
  return (
    <div
      className="rounded-xl border border-white/10 shadow-2xl overflow-hidden text-white text-sm"
      style={{ background: "rgba(17,24,39,0.92)", backdropFilter: "blur(12px)" }}
    >
      <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between gap-3">
        <span className="font-bold text-base">{data.name}</span>
        <span
          className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
          style={{ background: color + "30", color, border: `1px solid ${color}50` }}
        >
          {data.intensityLevel}
        </span>
      </div>
      <div className="px-4 py-3 space-y-2">
        <div className="flex items-center justify-between gap-6">
          <span className="flex items-center gap-1.5 text-gray-400 text-xs"><Activity className="w-3 h-3" />Emissions</span>
          <span className="font-mono font-bold" style={{ color }}>{data.totalEmissions} MtCO₂e</span>
        </div>
        <div className="flex items-center justify-between gap-6">
          <span className="flex items-center gap-1.5 text-gray-400 text-xs"><Users className="w-3 h-3" />Population</span>
          <span className="font-mono font-semibold text-white">
            {data.population >= 1e6 ? `${(data.population / 1e6).toFixed(1)}M` : `${(data.population / 1e3).toFixed(0)}K`}
          </span>
        </div>
        {data.sectors.length > 0 && (
          <div className="pt-2 border-t border-white/10">
            <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-2">Emission Sources</p>
            {data.sectors.slice(0, 4).map((s) => (
              <div key={s.name} className="flex items-center gap-2 mb-1">
                <div className="text-[10px] text-gray-400 w-20 truncate">{s.name}</div>
                <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${s.percentage}%`, backgroundColor: color }}
                  />
                </div>
                <div className="text-[10px] font-mono text-gray-300 w-8 text-right">{s.percentage}%</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ---- PUBLIC EXPORT ----
export { IndiaMap, StateCityMap, MarkerMap };

export const CountryMap = memo(({ countryCode, onStateClick }: CountryMapProps) => {
  if (countryCode === "IND") {
    return <IndiaMap countryCode={countryCode} onStateClick={onStateClick} />;
  }
  return <MarkerMap countryCode={countryCode} onStateClick={onStateClick} />;
});
CountryMap.displayName = "CountryMap";
