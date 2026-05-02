import { motion } from "framer-motion";

interface BattleBarProps {
  messiPercentage: number;
  ronaldoPercentage: number;
  totalVotes: number;
}

export function BattleBar({ messiPercentage, ronaldoPercentage, totalVotes }: BattleBarProps) {
  // Ensure we show something even if 0 votes
  const mPct = totalVotes === 0 ? 50 : messiPercentage;
  const rPct = totalVotes === 0 ? 50 : ronaldoPercentage;

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col gap-2 my-8 px-4" data-testid="battle-bar">
      <div className="flex justify-between items-end text-sm md:text-base font-bold px-1">
        <div className="flex items-baseline gap-2 text-messi">
          <span className="text-2xl md:text-3xl">{mPct.toFixed(1)}%</span>
          <span className="uppercase tracking-wider hidden sm:inline-block">Messi</span>
        </div>
        <div className="text-muted-foreground font-mono text-xs uppercase tracking-widest">
          {totalVotes.toLocaleString()} Votes
        </div>
        <div className="flex items-baseline gap-2 text-ronaldo">
          <span className="uppercase tracking-wider hidden sm:inline-block">Ronaldo</span>
          <span className="text-2xl md:text-3xl">{rPct.toFixed(1)}%</span>
        </div>
      </div>
      
      <div className="h-4 md:h-6 w-full bg-card rounded-full overflow-hidden flex shadow-inner border border-border/50">
        <motion.div 
          className="h-full bg-messi shadow-[0_0_15px_rgba(var(--color-messi),0.6)]"
          initial={{ width: "50%" }}
          animate={{ width: `${mPct}%` }}
          transition={{ type: "spring", stiffness: 50, damping: 15 }}
          data-testid="battle-bar-messi"
        />
        <motion.div 
          className="h-full bg-ronaldo shadow-[0_0_15px_rgba(var(--color-ronaldo),0.6)]"
          initial={{ width: "50%" }}
          animate={{ width: `${rPct}%` }}
          transition={{ type: "spring", stiffness: 50, damping: 15 }}
          data-testid="battle-bar-ronaldo"
        />
      </div>
    </div>
  );
}
