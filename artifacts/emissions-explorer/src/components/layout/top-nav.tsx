import { Search, Globe2, Info, Map as MapIcon, BarChart3 } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useGetCountryEmissions } from "@workspace/api-client-react";

export function TopNav() {
  const [location, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  
  const { data: countries } = useGetCountryEmissions();

  const filteredCountries = countries?.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.countryCode.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 5) || [];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-20 glass-panel border-b-0 border-t-0 border-x-0 bg-panel/80">
      <div className="max-w-screen-2xl mx-auto h-full px-6 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 group-hover:bg-primary/20 transition-colors">
            <Globe2 className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-display font-bold text-foreground tracking-wide group-hover:text-primary transition-colors">
              Earth<span className="text-primary text-glow">Pulse</span>
            </h1>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest -mt-1 font-medium">
              GHG Emissions Explorer
            </p>
          </div>
        </Link>

        {/* Search */}
        <div className="relative hidden md:block w-96">
          <div className={cn(
            "relative flex items-center w-full h-11 rounded-full bg-input/50 border transition-all duration-300",
            isSearchFocused ? "border-primary shadow-[0_0_15px_rgba(56,189,248,0.2)]" : "border-border hover:border-white/20"
          )}>
            <Search className="w-4 h-4 text-muted-foreground ml-4" />
            <input
              type="text"
              placeholder="Search for a country..."
              className="w-full h-full bg-transparent border-none outline-none px-3 text-sm text-foreground placeholder:text-muted-foreground"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
            />
          </div>

          {/* Search Dropdown */}
          {isSearchFocused && searchQuery && (
            <div className="absolute top-14 left-0 right-0 glass-card p-2 animate-fade-in z-50">
              {filteredCountries.length > 0 ? (
                <div className="flex flex-col gap-1">
                  {filteredCountries.map(country => (
                    <button
                      key={country.countryCode}
                      className="flex items-center justify-between px-3 py-2 rounded-md hover:bg-white/5 text-left transition-colors"
                      onClick={() => {
                        setLocation(`/country/${country.countryCode}`);
                        setSearchQuery("");
                      }}
                    >
                      <span className="font-medium text-sm">{country.name}</span>
                      <span className="text-xs text-muted-foreground uppercase">{country.countryCode}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="px-3 py-4 text-sm text-muted-foreground text-center">
                  No countries found
                </div>
              )}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Link href="/" className={cn(
            "p-2.5 rounded-full transition-all duration-300",
            location === "/" ? "bg-primary/20 text-primary border border-primary/30" : "bg-white/5 text-muted-foreground hover:bg-white/10 border border-transparent"
          )}>
            <Globe2 className="w-5 h-5" />
          </Link>
          <button className="p-2.5 rounded-full bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-white transition-all duration-300">
            <Info className="w-5 h-5" />
          </button>
        </div>

      </div>
    </nav>
  );
}
