"use client";
import React, { useState, useEffect } from "react";

export default function DashboardPage() {
  const [insights, setInsights] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Simulate fetching insights from the Reasoning API
  useEffect(() => {
    async function fetchInsights() {
      try {
        const res = await fetch("/api/reason", { method: "POST" });
        const json = await res.json();
        if (json.data) {
          setInsights(json.data);
        }
      } catch (e) {
        console.error("Failed to fetch insights", e);
      } finally {
        setLoading(false);
      }
    }
    fetchInsights();
  }, []);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-biolum-card/60 border border-white/5 rounded-2xl p-6">
          <h3 className="text-sm font-medium text-biolum-muted mb-2">Active MCP Streams</h3>
          <p className="text-4xl font-bold text-biolum-text">4</p>
          <p className="text-xs text-biolum-emerald mt-2">+12% event velocity</p>
        </div>
        <div className="bg-biolum-card/60 border border-white/5 rounded-2xl p-6">
          <h3 className="text-sm font-medium text-biolum-muted mb-2">Vector Graph Size</h3>
          <p className="text-4xl font-bold text-biolum-text">24.1k</p>
          <p className="text-xs text-biolum-emerald mt-2">Embeddings sync complete</p>
        </div>
        <div className="bg-biolum-card/60 border border-white/5 rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-biolum-purple/20 blur-[50px] rounded-full" />
          <h3 className="text-sm font-medium text-biolum-muted mb-2">Closed Loops</h3>
          <p className="text-4xl font-bold text-biolum-text">12</p>
          <p className="text-xs text-biolum-purple mt-2">Spec-to-Code conversions</p>
        </div>
      </div>

      {/* Adaptive Graph of Thoughts & Anomaly Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Feed Section */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold border-b border-white/10 pb-4">Closed-Loop Reasoning Feed</h2>
          
          {loading ? (
            <div className="flex items-center justify-center h-48">
              <div className="w-8 h-8 border-2 border-biolum-neon border-t-transparent rounded-full animate-spin" />
            </div>
          ) : insights.length === 0 ? (
            <div className="bg-biolum-card/40 border border-white/5 p-8 rounded-2xl text-center text-biolum-muted">
              No anomalies detected. System is operating at peak efficiency.
            </div>
          ) : (
            insights.map((insight, idx) => (
              <div key={idx} className="bg-biolum-card/60 border border-biolum-neon/20 rounded-2xl p-6 shadow-[0_0_20px_rgba(14,165,233,0.05)] hover:border-biolum-neon/50 transition-colors">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-biolum-neon/20 flex items-center justify-center border border-biolum-neon/30 text-biolum-neon">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-biolum-text">Anomaly Detected</h3>
                    <p className="text-xs text-biolum-muted">Gemini 1.5 Pro Reasoning Engine</p>
                  </div>
                </div>
                
                <div className="space-y-4 text-sm">
                  <div className="bg-white/5 p-4 rounded-lg">
                    <span className="font-semibold text-biolum-muted block mb-1">Detected Bottleneck:</span>
                    <span className="text-biolum-text">{insight.bottleneck}</span>
                  </div>
                  <div className="bg-white/5 p-4 rounded-lg">
                    <span className="font-semibold text-biolum-muted block mb-1">Cross-Platform Correlation:</span>
                    <span className="text-biolum-text">{insight.slack_correlation}</span>
                  </div>
                  <div className="bg-biolum-emerald/10 border border-biolum-emerald/30 p-4 rounded-lg">
                    <span className="font-semibold text-biolum-emerald block mb-1">Proposed Intervention:</span>
                    <span className="text-biolum-text">{insight.proposed_intervention}</span>
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <button className="px-6 py-2 bg-biolum-emerald text-biolum-bg font-bold rounded-lg hover:shadow-[0_0_15px_rgba(16,185,129,0.4)] transition-all">
                    Execute Intervention Factory
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Graph Visualizer Section */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold border-b border-white/10 pb-4">Knowledge Graph</h2>
          <div className="bg-biolum-card/60 border border-white/5 rounded-2xl p-6 h-[400px] flex flex-col items-center justify-center relative overflow-hidden">
            {/* Simulated Nodes */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none">
              <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-biolum-emerald rounded-full shadow-[0_0_10px_#10b981] animate-pulse" />
              <div className="absolute bottom-1/4 right-1/4 w-4 h-4 bg-biolum-neon rounded-full shadow-[0_0_10px_#0ea5e9] animate-pulse" style={{ animationDelay: '1s' }} />
              <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-biolum-purple rounded-full shadow-[0_0_10px_#8b5cf6] animate-pulse" style={{ animationDelay: '2s' }} />
              
              <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
                <line x1="25" y1="25" x2="75" y2="75" stroke="#0ea5e9" strokeWidth="0.5" />
                <line x1="25" y1="25" x2="66" y2="33" stroke="#10b981" strokeWidth="0.5" />
              </svg>
            </div>
            
            <div className="text-center z-10 bg-biolum-card/80 p-4 rounded-xl backdrop-blur-md border border-white/10">
              <p className="text-sm text-biolum-text font-semibold">Graph of Thoughts</p>
              <p className="text-xs text-biolum-muted">Actively monitoring vector proximity...</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
