'use client'

import { ArrowUpRight, Play } from 'lucide-react';

export function Hidden() {
    return (
        <>
            <style>{`
      @keyframes hidden-glow {
        0%   { background-position:   0% 50%; }
        100% { background-position: 300% 50%; }
      }
      @keyframes hidden-pulse {
        0%, 100% { box-shadow: 0 0 0 0 rgba(0,255,0,0.55); }
        50%      { box-shadow: 0 0 0 12px rgba(0,255,0,0); }
      }
      @media (prefers-reduced-motion: reduce) {
        [data-anim] { animation: none !important; }
      }
    `}</style>

            <div className="my-10 flex justify-center px-4">
                <a
                    href="/ponencia.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Abrir la ponencia en una nueva pestaña"
                    className="group relative inline-flex items-center gap-3 overflow-hidden rounded-xl bg-green-500 px-8 py-4 font-mono text-lg font-black tracking-tight text-black transition-all duration-300 hover:-translate-y-0.5 hover:bg-green-400 hover:shadow-[0_0_60px_-5px_rgba(0,255,0,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:text-xl"
                    style={{ animation: 'hidden-pulse 2.2s ease-out infinite' }}
                >
                    {/* sheen sweep */}
                    <span
                        aria-hidden
                        data-anim
                        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                    />

                    <Play className="relative h-5 w-5 fill-black" />
                    <span className="relative">VER SLIDES</span>
                    <ArrowUpRight className="relative h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
            </div>
        </>
    );
}
