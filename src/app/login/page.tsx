import React from 'react'
import { login, signup } from './actions'
import Link from 'next/link'

export default function LoginPage({ searchParams }: { searchParams: { error?: string } }) {
  return (
    <div className="min-h-screen bg-biolum-bg text-biolum-text flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-biolum-neon/10 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="bg-biolum-card/60 backdrop-blur-xl border border-white/10 p-8 rounded-2xl w-full max-w-md z-10 shadow-[0_0_30px_rgba(14,165,233,0.1)]">
        <div className="text-center mb-8">
          <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-biolum-text to-biolum-emerald text-transparent bg-clip-text">
            LoopOS
          </Link>
          <p className="text-biolum-muted mt-2 text-sm">Sign in to access your Closed-Loop Engine</p>
        </div>

        {searchParams?.error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg mb-6 text-sm text-center">
            {searchParams.error}
          </div>
        )}

        <form className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-biolum-muted mb-1" htmlFor="email">Email</label>
            <input 
              id="email" 
              name="email" 
              type="email" 
              required 
              className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-biolum-text focus:outline-none focus:border-biolum-neon transition-colors"
              placeholder="you@company.com"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-biolum-muted mb-1" htmlFor="password">Password</label>
            <input 
              id="password" 
              name="password" 
              type="password" 
              required 
              className="w-full bg-black/30 border border-white/10 rounded-lg p-3 text-biolum-text focus:outline-none focus:border-biolum-neon transition-colors"
              placeholder="••••••••"
            />
          </div>

          <div className="flex flex-col gap-3 mt-4">
            <button 
              formAction={login} 
              className="w-full py-3 bg-biolum-text text-biolum-bg font-bold rounded-lg hover:shadow-[0_0_15px_rgba(255,255,255,0.4)] transition-all"
            >
              Log In
            </button>
            <button 
              formAction={signup} 
              className="w-full py-3 bg-transparent border border-white/10 text-biolum-text font-bold rounded-lg hover:bg-white/5 transition-all"
            >
              Sign Up
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
