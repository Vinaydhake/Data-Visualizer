import { useEffect, useRef, useState, useMemo, memo, Component, ReactNode, ErrorInfo } from 'react';
import Globe from 'react-globe.gl';
import { useGetCountryEmissions } from '@workspace/api-client-react';
import { useLocation } from 'wouter';
import { getIntensityColor } from '@/lib/utils';

const GEOJSON_URL = 'https://raw.githubusercontent.com/vasturiano/react-globe.gl/master/example/datasets/ne_110m_admin_0_countries.geojson';

class GlobeErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(_error: Error, _info: ErrorInfo) {}
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

const GlobeComponent = memo(() => {
  const globeRef = useRef<any>();
  const [countriesGeoJson, setCountriesGeoJson] = useState<any>(null);
  const [hoverD, setHoverD] = useState<any>(null);
  const [, setLocation] = useLocation();

  const { data: emissionsData } = useGetCountryEmissions();

  // Fetch topology
  useEffect(() => {
    fetch(GEOJSON_URL)
      .then(res => res.json())
      .then(setCountriesGeoJson);
  }, []);

  // Configure Auto-rotate
  useEffect(() => {
    if (globeRef.current) {
      globeRef.current.controls().autoRotate = true;
      globeRef.current.controls().autoRotateSpeed = 0.5;
      globeRef.current.controls().enableZoom = true;
      
      // Setup scene background (stars effect handled by CSS, keep scene transparent)
      globeRef.current.scene().background = null;
    }
  }, [globeRef.current]);

  // Merge API data with GeoJSON
  const mergedData = useMemo(() => {
    if (!countriesGeoJson || !emissionsData) return [];
    
    return countriesGeoJson.features.map((feature: any) => {
      // Map ISO_A3 or ISO_A2 from geojson to our countryCode
      const isoCode = feature.properties.ISO_A3;
      const apiData = emissionsData.find(d => d.countryCode === isoCode);
      
      return {
        ...feature,
        emissions: apiData || null
      };
    });
  }, [countriesGeoJson, emissionsData]);

  const getPolygonColor = (feat: any) => {
    if (!feat.emissions) return 'rgba(255, 255, 255, 0.05)';
    
    const baseColor = getIntensityColor(feat.emissions.intensityLevel);
    const isHovered = hoverD === feat;
    
    // Convert hex to rgba for transparency
    const r = parseInt(baseColor.slice(1, 3), 16);
    const g = parseInt(baseColor.slice(3, 5), 16);
    const b = parseInt(baseColor.slice(5, 7), 16);
    
    return `rgba(${r}, ${g}, ${b}, ${isHovered ? 0.8 : 0.4})`;
  };

  const onPolygonClick = (polygon: any) => {
    if (polygon.emissions) {
      setLocation(`/country/${polygon.emissions.countryCode}`);
      
      // Point camera at clicked country
      if (globeRef.current) {
        globeRef.current.pointOfView({ 
          lat: polygon.emissions.latitude, 
          lng: polygon.emissions.longitude, 
          altitude: 1.5 
        }, 1000);
      }
    }
  };

  return (
    <div className="w-full h-full flex items-center justify-center cursor-move mix-blend-screen">
      <Globe
        ref={globeRef}
        backgroundColor="rgba(0,0,0,0)"
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-water.png"
        polygonsData={mergedData}
        polygonAltitude={(d: any) => (d === hoverD ? 0.06 : 0.01)}
        polygonCapColor={getPolygonColor}
        polygonSideColor={() => 'rgba(0, 0, 0, 0.5)'}
        polygonStrokeColor={() => '#111'}
        onPolygonHover={setHoverD}
        onPolygonClick={onPolygonClick}
        polygonsTransitionDuration={300}
        polygonLabel={(d: any) => {
          if (!d.emissions) return `
            <div class="bg-card/90 backdrop-blur-md border border-white/10 p-3 rounded-lg shadow-xl text-white font-sans">
              <b>${d.properties.ADMIN}</b><br/>
              <span class="text-muted-foreground text-xs">No data available</span>
            </div>
          `;
          return `
            <div class="bg-card/90 backdrop-blur-md border border-white/10 p-4 rounded-xl shadow-2xl text-white font-sans min-w-[200px]">
              <div class="flex justify-between items-start mb-2 border-b border-white/10 pb-2">
                <b class="text-lg font-display">${d.emissions.name}</b>
                <span class="text-xs uppercase px-2 py-1 rounded bg-white/10 text-${d.emissions.intensityLevel === 'low' ? 'green-400' : d.emissions.intensityLevel === 'very-high' ? 'red-400' : 'yellow-400'}">${d.emissions.intensityLevel}</span>
              </div>
              <div class="flex flex-col gap-1 text-sm">
                <div class="flex justify-between">
                  <span class="text-muted-foreground">Emissions:</span>
                  <span class="font-mono font-bold">${d.emissions.totalEmissions} Mt</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-muted-foreground">Global Rank:</span>
                  <span class="font-mono font-bold text-primary">#${d.emissions.rank}</span>
                </div>
              </div>
              <div class="mt-3 text-[10px] text-center text-primary/60 uppercase tracking-widest animate-pulse">Click for details</div>
            </div>
          `;
        }}
      />
    </div>
  );
});

GlobeComponent.displayName = 'GlobeComponent';

const GlobeWebGLFallback = () => (
  <div className="w-full h-full flex items-center justify-center flex-col gap-4">
    <div className="text-6xl">🌍</div>
    <div className="text-center">
      <p className="text-foreground font-semibold text-lg">3D Globe Unavailable</p>
      <p className="text-muted-foreground text-sm mt-1">WebGL is not supported in this environment.</p>
      <p className="text-muted-foreground text-sm">Use the country list in the side panel to explore data.</p>
    </div>
  </div>
);

export const GlobeView = () => (
  <GlobeErrorBoundary fallback={<GlobeWebGLFallback />}>
    <GlobeComponent />
  </GlobeErrorBoundary>
);
