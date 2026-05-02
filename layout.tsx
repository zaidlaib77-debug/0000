import { Link, useLocation } from "wouter";
import { Moon, Sun, Trophy, BarChart2 } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { theme, setTheme } = useTheme();
  const [location] = useLocation();

  return (
    <div className="min-h-[100dvh] flex flex-col w-full bg-background selection:bg-messi/30 text-foreground overflow-x-hidden">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2 group" data-testid="link-home">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-messi to-ronaldo flex items-center justify-center p-[2px]">
              <div className="w-full h-full bg-background rounded-full flex items-center justify-center">
                <Trophy className="w-4 h-4 group-hover:scale-110 transition-transform duration-300" />
              </div>
            </div>
            <span className="font-bold tracking-tight text-xl bg-clip-text text-transparent bg-gradient-to-r from-messi to-ronaldo">
              GOAT VOTE
            </span>
          </Link>

          <nav className="flex items-center gap-1 md:gap-4">
            <Link 
              href="/" 
              className={`text-sm font-medium transition-colors hover:text-foreground/80 px-3 py-2 rounded-md ${location === '/' ? 'bg-secondary' : 'text-foreground/60'}`}
              data-testid="nav-arena"
            >
              Arena
            </Link>
            <Link 
              href="/stats" 
              className={`text-sm font-medium transition-colors hover:text-foreground/80 px-3 py-2 rounded-md flex items-center gap-2 ${location === '/stats' ? 'bg-secondary' : 'text-foreground/60'}`}
              data-testid="nav-stats"
            >
              <BarChart2 className="w-4 h-4 hidden sm:inline-block" />
              Stats
            </Link>
            
            <div className="w-px h-6 bg-border mx-2"></div>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              className="w-9 h-9 rounded-full"
              data-testid="btn-theme-toggle"
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1 flex flex-col w-full relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.03] pointer-events-none mix-blend-overlay"></div>
        {children}
      </main>

      <footer className="w-full border-t border-border/40 py-6 md:py-8 bg-card/50">
        <div className="container mx-auto flex flex-col items-center justify-center gap-4 px-4 text-center">
          <p className="text-sm text-muted-foreground font-medium uppercase tracking-widest">
            Powered by global fans
          </p>
          <div className="flex gap-4 text-xs text-muted-foreground/60">
            <span>© {new Date().getFullYear()} GOAT Vote</span>
            <span>•</span>
            <span>A historic rivalry</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
