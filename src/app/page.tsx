import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-biolum-bg text-biolum-text flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
      {/* Bioluminescent Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-biolum-neon/10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="z-10 relative max-w-5xl w-full flex flex-col items-center">
        <h1 className="text-6xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-biolum-text via-biolum-neon to-biolum-emerald text-transparent bg-clip-text drop-shadow-[0_0_15px_rgba(14,165,233,0.5)]">
          LoopOS
        </h1>
        <p className="text-xl md:text-2xl text-biolum-muted max-w-3xl mb-12 leading-relaxed">
          The AI-Native platform to transform Open Loop companies into <span className="text-biolum-emerald font-semibold drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]">Closed Loop</span> organizations. Eliminate human middleware and enforce Queryable Legibility.
        </p>
        
        <Link href="/dashboard" className="inline-block px-8 py-4 bg-biolum-text text-biolum-bg font-bold rounded-full text-lg transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(14,165,233,0.6)] cursor-pointer">
          Initialize Spec-First Engine
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 w-full">
          {[
            {
              title: "Pillar 1: Ingestion Layer",
              desc: "Continuous collection of organizational exhaust via Model Context Protocol (MCP) integrations with Slack, Linear, and GitHub.",
              color: "border-biolum-neon group-hover:shadow-[0_0_20px_rgba(14,165,233,0.4)]"
            },
            {
              title: "Pillar 2: Reasoning Engine",
              desc: "Autonomous detection of operational bottlenecks and drift using an Adaptive Graph of Thoughts mapped across a Vector Knowledge Graph.",
              color: "border-biolum-purple group-hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]"
            },
            {
              title: "Pillar 3: Output Factory",
              desc: "Spec-First Engineering workflow generating verifiable, mutation-tested implementations and organizational corrections autonomously.",
              color: "border-biolum-emerald group-hover:shadow-[0_0_20px_rgba(16,185,129,0.4)]"
            }
          ].map((feature, i) => (
            <div key={i} className={`group bg-biolum-card/60 backdrop-blur-xl border border-white/5 ${feature.color} p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2`} style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
              <h2 className="text-2xl font-bold mb-4 text-white">{feature.title}</h2>
              <p className="text-biolum-muted leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
