import { useGetVoteStats, useCastVote, useGetVoteStatus, getGetVoteStatsQueryKey, getGetVoteStatusQueryKey, getGetVoteTotalsQueryKey, getGetCountryBreakdownQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { BattleBar } from "@/components/battle-bar";
import { Skeleton } from "@/components/ui/skeleton";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import React from "react";

function PlayerCard({ 
  player, 
  name, 
  country, 
  stats, 
  imageSrc, 
  colorClass, 
  bgGlowClass,
  isVoted,
  isDisabled,
  onVote
}: {
  player: "messi" | "ronaldo";
  name: string;
  country: string;
  stats: string;
  imageSrc: string;
  colorClass: string;
  bgGlowClass: string;
  isVoted: boolean;
  isDisabled: boolean;
  onVote: () => void;
}) {
  return (
    <motion.div 
      className={`relative group rounded-3xl overflow-hidden bg-card border-2 flex flex-col h-full ${isVoted ? `border-${player} shadow-[0_0_30px_rgba(var(--color-${player}),0.3)]` : 'border-transparent hover:border-border'} transition-all duration-500`}
      whileHover={!isDisabled ? { scale: 1.02, y: -5 } : {}}
      data-testid={`player-card-${player}`}
    >
      <div className={`absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-700 bg-gradient-to-t ${bgGlowClass} to-transparent pointer-events-none`} />
      
      {isVoted && (
        <div className="absolute top-4 right-4 z-20 bg-background/80 backdrop-blur text-foreground px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest border border-border shadow-lg">
          Your GOAT
        </div>
      )}

      <div className="w-full aspect-[3/4] relative overflow-hidden bg-muted/20">
        <img 
          src={imageSrc} 
          alt={`${name} portrait`} 
          className="w-full h-full object-cover object-top filter contrast-125 saturate-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col flex-1 p-6 md:p-8 -mt-20">
        <div className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-1">{country}</div>
        <h2 className="text-4xl md:text-5xl font-black uppercase italic tracking-tight mb-4">{name}</h2>
        <p className="text-sm md:text-base text-muted-foreground/80 font-medium mb-8 flex-1">{stats}</p>
        
        <button
          onClick={onVote}
          disabled={isDisabled}
          className={`w-full py-4 rounded-xl text-lg font-black uppercase tracking-widest transition-all duration-300 
            ${isVoted 
              ? `bg-${player} text-white shadow-[0_0_20px_rgba(var(--color-${player}),0.5)]` 
              : isDisabled 
                ? 'bg-muted text-muted-foreground cursor-not-allowed'
                : `bg-card border-2 border-border hover:bg-${player} hover:border-${player} hover:text-white`}`}
          data-testid={`btn-vote-${player}`}
        >
          {isVoted ? "Voted" : isDisabled ? "Already Voted" : `Vote ${name}`}
        </button>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const queryClient = useQueryClient();
  
  const { data: stats, isLoading: statsLoading } = useGetVoteStats({
    query: {
      queryKey: getGetVoteStatsQueryKey(),
      refetchInterval: 10000,
    }
  });

  const { data: status, isLoading: statusLoading } = useGetVoteStatus({
    query: {
      queryKey: getGetVoteStatusQueryKey()
    }
  });

  const castVoteMutation = useCastVote();
  const [showConfetti, setShowConfetti] = React.useState<'messi' | 'ronaldo' | null>(null);

  const handleVote = (player: "messi" | "ronaldo") => {
    castVoteMutation.mutate({ data: { player } }, {
      onSuccess: () => {
        toast.success(`You voted for ${player === 'messi' ? 'Messi' : 'Ronaldo'}!`, {
          style: { 
            background: `hsl(var(--${player}))`,
            color: 'white',
            border: 'none'
          }
        });
        setShowConfetti(player);
        setTimeout(() => setShowConfetti(null), 3000);
        
        // Invalidate all related queries
        queryClient.invalidateQueries({ queryKey: getGetVoteStatsQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetVoteStatusQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetVoteTotalsQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetCountryBreakdownQueryKey() });
      },
      onError: (err: unknown) => {
        const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
        toast.error(msg || "Failed to cast vote");
      }
    });
  };

  const isLoading = statsLoading || statusLoading;

  return (
    <div className="w-full flex-1 flex flex-col py-8 px-4 md:px-8">
      {/* Confetti overlay for visual effect */}
      <AnimatePresence>
        {showConfetti && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`fixed inset-0 z-50 pointer-events-none mix-blend-screen bg-${showConfetti}/20`}
          />
        )}
      </AnimatePresence>

      <div className="container mx-auto max-w-6xl flex flex-col flex-1">
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black uppercase italic tracking-tighter text-foreground mb-4">
            Settle The <span className="text-transparent bg-clip-text bg-gradient-to-r from-messi via-purple-500 to-ronaldo">Debate</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground font-medium max-w-2xl mx-auto">
            The world is watching. Cast your vote and secure your GOAT's legacy in real-time.
          </p>
        </div>

        {isLoading ? (
          <div className="w-full max-w-3xl mx-auto mb-8 px-4 h-16 flex items-center justify-center">
            <Skeleton className="w-full h-8 rounded-full" />
          </div>
        ) : (
          <BattleBar 
            messiPercentage={stats?.messiPercentage || 0}
            ronaldoPercentage={stats?.ronaldoPercentage || 0}
            totalVotes={stats?.totals.total || 0}
          />
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mt-4 flex-1">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <PlayerCard 
              player="messi"
              name="Lionel Messi"
              country="Argentina"
              stats="8 Ballon d'Ors • World Cup Winner • 4 Champions Leagues • Most G/A in history"
              imageSrc="/images/messi.png"
              colorClass="text-messi"
              bgGlowClass="from-messi/30"
              isVoted={status?.votedFor === "messi"}
              isDisabled={!!status?.hasVoted || castVoteMutation.isPending}
              onVote={() => handleVote("messi")}
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          >
            <PlayerCard 
              player="ronaldo"
              name="Cristiano Ronaldo"
              country="Portugal"
              stats="5 Ballon d'Ors • 5 Champions Leagues • All-time Top Goalscorer • Mr. Champions League"
              imageSrc="/images/ronaldo.png"
              colorClass="text-ronaldo"
              bgGlowClass="from-ronaldo/30"
              isVoted={status?.votedFor === "ronaldo"}
              isDisabled={!!status?.hasVoted || castVoteMutation.isPending}
              onVote={() => handleVote("ronaldo")}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
