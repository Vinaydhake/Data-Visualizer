import { memo, useMemo } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  ZoomableGroup,
} from "react-simple-maps";
import { useGetStateEmissions, useGetCountryEmissionDetail } from "@workspace/api-client-react";
import { getIntensityColor } from "@/lib/utils";
import { Loader2 } from "lucide-react";

// Fallback world map to zoom into
const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

interface CountryMapProps {
  countryCode: string;
}

const MapComponent = memo(({ countryCode }: CountryMapProps) => {
  const { data: statesData, isLoading: isStatesLoading } = useGetStateEmissions(countryCode);
  const { data: countryData, isLoading: isCountryLoading } = useGetCountryEmissionDetail(countryCode);

  if (isStatesLoading || isCountryLoading) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  if (!countryData) return null;

  // Zoom center based on country coordinates
  const mapCenter: [number, number] = [countryData.longitude, countryData.latitude];

  return (
    <div className="w-full h-full relative">
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{ scale: 800 }}
        className="w-full h-full outline-none"
      >
        <ZoomableGroup center={mapCenter} zoom={1} minZoom={1} maxZoom={10}>
          {/* Base World Map */}
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const isTargetCountry = geo.properties.name === countryData.name || geo.id === countryData.countryCode;
                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill={isTargetCountry ? "rgba(30, 41, 59, 0.8)" : "rgba(15, 23, 42, 0.4)"}
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth={0.5}
                    style={{
                      default: { outline: "none" },
                      hover: { outline: "none", fill: isTargetCountry ? "rgba(30, 41, 59, 1)" : "rgba(15, 23, 42, 0.4)" },
                      pressed: { outline: "none" },
                    }}
                  />
                );
              })
            }
          </Geographies>

          {/* State Markers */}
          {statesData?.map((state) => {
            const color = getIntensityColor(state.intensityLevel);
            // Size based on total emissions relative to rank
            const size = Math.max(4, Math.min(20, (200 / state.rank) * 2));
            
            return (
              <Marker key={state.stateCode} coordinates={[state.longitude, state.latitude]}>
                <g className="cursor-pointer group hover:z-50 transition-all duration-300">
                  <circle
                    r={size}
                    fill={color}
                    fillOpacity={0.6}
                    stroke={color}
                    strokeWidth={2}
                    className="animate-pulse-slow"
                  />
                  {/* Inner dot */}
                  <circle r={size * 0.3} fill="#fff" />
                  
                  {/* Tooltip trigger area */}
                  <circle r={size * 2} fill="transparent" />
                  
                  <text
                    textAnchor="middle"
                    y={-size - 8}
                    className="font-sans text-[8px] font-bold fill-white opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ filter: "drop-shadow(0px 2px 4px rgba(0,0,0,0.8))" }}
                  >
                    {state.name}
                  </text>
                  <text
                    textAnchor="middle"
                    y={-size - 18}
                    className="font-mono text-[7px] fill-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ filter: "drop-shadow(0px 2px 4px rgba(0,0,0,0.8))" }}
                  >
                    {state.totalEmissions} MtCO₂e
                  </text>
                </g>
              </Marker>
            );
          })}
        </ZoomableGroup>
      </ComposableMap>
      
      {/* Decorative Overlays */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_100px_rgba(11,15,25,1)]" />
    </div>
  );
});

MapComponent.displayName = "CountryMap";
export { MapComponent as CountryMap };
