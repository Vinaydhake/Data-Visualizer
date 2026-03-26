import { useRoute, Link } from "wouter";
import { TopNav } from "@/components/layout/top-nav";
import { CountryMap } from "@/components/visualizations/country-map";
import { GlassCard } from "@/components/ui/glass-card";
import { ArrowLeft, MapPin } from "lucide-react";
import { useGetCountryEmissionDetail } from "@workspace/api-client-react";

export default function MapView() {
  const [, params] = useRoute("/country/:code/map");
  const countryCode = params?.code;
  
  const { data: countryData } = useGetCountryEmissionDetail(countryCode || "");

  if (!countryCode) return null;

  return (
    <div className="w-full h-screen relative bg-background overflow-hidden flex flex-col">
      <TopNav />
      
      <main className="flex-1 relative mt-20">
        <CountryMap countryCode={countryCode} />
        
        {/* Overlays */}
        <div className="absolute top-8 left-8 z-20 animate-slide-in-right">
          <Link href={`/country/${countryCode}`}>
            <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-panel/80 backdrop-blur-md border border-white/10 text-muted-foreground hover:text-white hover:bg-panel transition-all mb-4 group">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span className="text-sm font-medium">Back to Globe</span>
            </button>
          </Link>
          
          {countryData && (
            <GlassCard className="p-6 w-80">
              <div className="flex items-center gap-3 mb-4 border-b border-white/10 pb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/30">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-display font-bold text-foreground leading-none">{countryData.name}</h2>
                  <p className="text-xs text-muted-foreground mt-1">Regional Emissions Map</p>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground leading-relaxed">
                Explore emission hotspots across states and provinces. Bubble size represents total emissions, color indicates intensity level.
              </p>
            </GlassCard>
          )}
        </div>
      </main>
    </div>
  );
}
