import { useGetVoteStats, getGetVoteStatsQueryKey } from "@workspace/api-client-react";
import { BattleBar } from "@/components/battle-bar";
import { getFlagEmoji } from "@/lib/country-utils";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { Globe2 } from "lucide-react";

export default function Stats() {
  const { data: stats, isLoading, dataUpdatedAt } = useGetVoteStats({
    query: {
      queryKey: getGetVoteStatsQueryKey(),
      refetchInterval: 10000,
    }
  });

  const lastUpdated = dataUpdatedAt ? new Date(dataUpdatedAt).toLocaleTimeString() : "";

  return (
    <div className="w-full flex-1 flex flex-col py-8 px-4 md:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-12 border-b border-border/50 pb-8">
          <div>
            <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-foreground flex items-center gap-3">
              <Globe2 className="w-8 h-8 md:w-12 md:h-12 text-muted-foreground" />
              Global Analytics
            </h1>
            <p className="text-muted-foreground mt-2 font-medium">Real-time breakdown of the ultimate rivalry.</p>
          </div>
          {lastUpdated && (
            <div className="text-sm font-mono text-muted-foreground flex items-center gap-2 bg-card px-3 py-1.5 rounded-md border border-border">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              Live • Last updated {lastUpdated}
            </div>
          )}
        </div>

        {isLoading ? (
          <div className="space-y-12">
            <Skeleton className="w-full h-16 rounded-xl max-w-3xl mx-auto" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Skeleton className="w-full h-[400px] rounded-2xl" />
              <Skeleton className="w-full h-[400px] rounded-2xl" />
            </div>
          </div>
        ) : stats ? (
          <div className="space-y-16">
            <div className="bg-card/50 rounded-3xl p-6 border border-border/50">
              <h2 className="text-center text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4">Overall Global Split</h2>
              <BattleBar 
                messiPercentage={stats.messiPercentage}
                ronaldoPercentage={stats.ronaldoPercentage}
                totalVotes={stats.totals.total}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col bg-card rounded-2xl border border-border/50 overflow-hidden"
              >
                <div className="p-6 bg-gradient-to-b from-messi/10 to-transparent border-b border-border/50">
                  <h2 className="text-2xl font-black uppercase italic tracking-tight text-messi">Team Messi</h2>
                  <p className="text-sm text-muted-foreground font-medium">Top 10 Countries by Vote Count</p>
                </div>
                <div className="flex flex-col p-4 gap-3">
                  {stats.topCountriesMessi.length === 0 ? (
                    <div className="py-8 text-center text-muted-foreground font-medium">No votes yet.</div>
                  ) : (
                    stats.topCountriesMessi.map((country, idx) => (
                      <div key={country.countryCode} className="flex items-center gap-4 p-2 rounded-lg hover:bg-muted/50 transition-colors" data-testid={`messi-country-${country.countryCode}`}>
                        <div className="w-6 text-center font-bold text-muted-foreground">{idx + 1}</div>
                        <div className="text-2xl">{getFlagEmoji(country.countryCode)}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between mb-1">
                            <span className="font-semibold truncate">{country.country}</span>
                            <span className="font-mono text-sm">{country.votes.toLocaleString()}</span>
                          </div>
                          <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-messi rounded-full" 
                              style={{ width: `${country.percentage}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="flex flex-col bg-card rounded-2xl border border-border/50 overflow-hidden"
              >
                <div className="p-6 bg-gradient-to-b from-ronaldo/10 to-transparent border-b border-border/50">
                  <h2 className="text-2xl font-black uppercase italic tracking-tight text-ronaldo">Team Ronaldo</h2>
                  <p className="text-sm text-muted-foreground font-medium">Top 10 Countries by Vote Count</p>
                </div>
                <div className="flex flex-col p-4 gap-3">
                  {stats.topCountriesRonaldo.length === 0 ? (
                    <div className="py-8 text-center text-muted-foreground font-medium">No votes yet.</div>
                  ) : (
                    stats.topCountriesRonaldo.map((country, idx) => (
                      <div key={country.countryCode} className="flex items-center gap-4 p-2 rounded-lg hover:bg-muted/50 transition-colors" data-testid={`ronaldo-country-${country.countryCode}`}>
                        <div className="w-6 text-center font-bold text-muted-foreground">{idx + 1}</div>
                        <div className="text-2xl">{getFlagEmoji(country.countryCode)}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between mb-1">
                            <span className="font-semibold truncate">{country.country}</span>
                            <span className="font-mono text-sm">{country.votes.toLocaleString()}</span>
                          </div>
                          <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-ronaldo rounded-full" 
                              style={{ width: `${country.percentage}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        ) : (
          <div className="text-center py-20 text-muted-foreground">
            Failed to load statistics.
          </div>
        )}
      </div>
    </div>
  );
}
