import React from "react";
import Link from "next/link";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-biolum-bg text-biolum-text flex overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-biolum-card border-r border-white/5 hidden md:flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-white/5">
          <Link href="/" className="text-xl font-bold bg-gradient-to-r from-biolum-text to-biolum-emerald text-transparent bg-clip-text">
            LoopOS
          </Link>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/dashboard" className="block px-4 py-2 rounded-lg bg-biolum-neon/10 text-biolum-neon font-medium border border-biolum-neon/20 shadow-[0_0_15px_rgba(14,165,233,0.15)] transition-all">
            Operations Feed
          </Link>
          <Link href="#" className="block px-4 py-2 rounded-lg text-biolum-muted hover:bg-white/5 transition-all">
            Knowledge Graph
          </Link>
          <Link href="#" className="block px-4 py-2 rounded-lg text-biolum-muted hover:bg-white/5 transition-all">
            Agent Factory
          </Link>
          <Link href="#" className="block px-4 py-2 rounded-lg text-biolum-muted hover:bg-white/5 transition-all">
            Integrations
          </Link>
        </nav>
        <div className="p-4 border-t border-white/5 text-sm text-biolum-muted text-center">
          v0.1.0-alpha
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative pb-16 md:pb-0">
        <header className="h-16 flex items-center justify-between px-4 md:px-8 bg-biolum-card/50 backdrop-blur-md border-b border-white/5 z-10 flex-shrink-0">
          <h1 className="text-lg md:text-xl font-semibold tracking-wide">Operations Feed</h1>
          <div className="flex items-center gap-2 md:gap-4">
            <span className="w-2 h-2 rounded-full bg-biolum-emerald shadow-[0_0_8px_#10b981] animate-pulse" />
            <span className="text-xs md:text-sm font-medium text-biolum-muted">System Active</span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8 relative z-0">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-biolum-card/95 backdrop-blur-lg border-t border-white/10 z-50 flex justify-around p-3 pb-safe">
        <Link href="/dashboard" className="text-biolum-neon font-medium text-xs flex flex-col items-center gap-1">
          <span className="text-lg leading-none">📊</span>
          Feed
        </Link>
        <Link href="#" className="text-biolum-muted hover:text-white transition-colors text-xs flex flex-col items-center gap-1">
          <span className="text-lg leading-none">🕸️</span>
          Graph
        </Link>
        <Link href="#" className="text-biolum-muted hover:text-white transition-colors text-xs flex flex-col items-center gap-1">
          <span className="text-lg leading-none">⚙️</span>
          Factory
        </Link>
        <Link href="#" className="text-biolum-muted hover:text-white transition-colors text-xs flex flex-col items-center gap-1">
          <span className="text-lg leading-none">🔌</span>
          Connect
        </Link>
      </nav>
    </div>
  );
}
