import { useRoute } from "wouter";
import { TopNav } from "@/components/layout/top-nav";
import { BottomLegend } from "@/components/layout/legend";
import { GlobeView } from "@/components/visualizations/globe-view";
import { CountryPanel } from "@/components/panels/country-panel";
import { GlobalStatsPanel } from "@/components/panels/global-stats-panel";
import { motion, AnimatePresence } from "framer-motion";

export default function Explorer() {
  const [match, params] = useRoute("/country/:code");
  const countryCode = match ? params?.code : null;

  return (
    <div className="w-full h-screen relative bg-background overflow-hidden flex flex-col">
      <TopNav />
      
      <main className="flex-1 relative mt-20 flex">
        {/* Main Visualization Area */}
        <div className={`transition-all duration-700 ease-in-out h-full relative ${countryCode ? 'w-full lg:w-2/3' : 'w-full'}`}>
          <GlobeView />
          <BottomLegend />
        </div>

        {/* Sliding Side Panel */}
        <AnimatePresence>
          <motion.div
            initial={{ width: 0, opacity: 0, x: 100 }}
            animate={{ 
              width: "33.333333%", 
              opacity: 1, 
              x: 0,
              display: "block"
            }}
            exit={{ width: 0, opacity: 0, x: 100, transition: { duration: 0.3 } }}
            transition={{ duration: 0.5, type: "spring", bounce: 0 }}
            className="hidden lg:block h-full glass-panel border-y-0 border-r-0 z-20 absolute right-0 top-0 bottom-0"
          >
            <div className="p-8 h-full">
              {countryCode ? (
                <CountryPanel key={countryCode} countryCode={countryCode} />
              ) : (
                <GlobalStatsPanel />
              )}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Mobile Panel Overlay */}
        <AnimatePresence>
          {countryCode && (
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="lg:hidden fixed inset-x-0 bottom-0 h-[80vh] glass-panel rounded-t-3xl z-50 p-6 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]"
            >
              <div className="w-12 h-1.5 bg-white/20 rounded-full mx-auto mb-6" />
              <CountryPanel key={countryCode} countryCode={countryCode} />
            </motion.div>
          )}
        </AnimatePresence>

      </main>
    </div>
  );
}
