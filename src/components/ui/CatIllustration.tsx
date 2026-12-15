import { cn } from "@/utils";

/**
 * Original anime-inspired cybernetic cat illustration (pure SVG, no external
 * assets). Used in About and as the no-WebGL fallback for 3D scenes.
 */
export function CatIllustration({ className, title = "Anime-style cybernetic cat mascot of CY3ER-CAT" }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 400 440" className={cn("h-auto w-full", className)} role="img" aria-label={title}>
      <defs>
        <linearGradient id="ci-metal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a3566" />
          <stop offset="0.5" stopColor="#141b3d" />
          <stop offset="1" stopColor="#0a0f26" />
        </linearGradient>
        <linearGradient id="ci-plate" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3b4a8a" />
          <stop offset="1" stopColor="#131a3a" />
        </linearGradient>
        <linearGradient id="ci-visor" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#22e6ff" stopOpacity="0.15" />
          <stop offset="0.5" stopColor="#9d5cff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ff2bd6" stopOpacity="0.15" />
        </linearGradient>
        <radialGradient id="ci-eye" cx="0.45" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#e8fdff" />
          <stop offset="0.35" stopColor="#22e6ff" />
          <stop offset="1" stopColor="#0a3d8f" />
        </radialGradient>
        <radialGradient id="ci-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#9d5cff" stopOpacity="0.45" />
          <stop offset="1" stopColor="#9d5cff" stopOpacity="0" />
        </radialGradient>
        <filter id="ci-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <circle cx="200" cy="215" r="190" fill="url(#ci-halo)" />
      {/* holo rings */}
      <g fill="none" filter="url(#ci-glow)">
        <ellipse cx="200" cy="395" rx="150" ry="22" stroke="#22e6ff" strokeOpacity="0.7" strokeDasharray="6 10" />
        <ellipse cx="200" cy="395" rx="110" ry="15" stroke="#ff2bd6" strokeOpacity="0.6" />
        <circle cx="200" cy="210" r="172" stroke="#9d5cff" strokeOpacity="0.25" strokeDasharray="2 14" />
      </g>

      {/* shoulders / collar */}
      <path d="M90 420 C 100 340, 150 318, 200 318 C 250 318, 300 340, 310 420 Z" fill="url(#ci-metal)" stroke="#22e6ff" strokeOpacity="0.4" />
      <path d="M140 338 L200 360 L260 338" fill="none" stroke="#9d5cff" strokeWidth="6" strokeLinecap="round" filter="url(#ci-glow)" />
      <path d="M190 360 l10 18 l10 -18 z" fill="#ff3b5c" filter="url(#ci-glow)" />
      <path d="M120 380 h40 l10 10 h20 M280 380 h-40 l-10 10 h-20" stroke="#22e6ff" strokeOpacity="0.55" fill="none" />

      {/* ears */}
      <path d="M92 168 L78 34 L178 112 Z" fill="url(#ci-plate)" stroke="#22e6ff" strokeOpacity="0.6" />
      <path d="M308 168 L322 34 L222 112 Z" fill="url(#ci-plate)" stroke="#22e6ff" strokeOpacity="0.6" />
      <path d="M104 140 L96 66 L152 112 Z" fill="#ff2bd6" fillOpacity="0.55" filter="url(#ci-glow)" />
      <path d="M296 140 L304 66 L248 112 Z" fill="#ff2bd6" fillOpacity="0.55" filter="url(#ci-glow)" />

      {/* head */}
      <path
        d="M200 92 C 290 92, 334 150, 330 214 C 326 276, 276 318, 200 318 C 124 318, 74 276, 70 214 C 66 150, 110 92, 200 92 Z"
        fill="url(#ci-metal)"
        stroke="#3b4a8a"
        strokeWidth="2"
      />
      {/* forehead panel + circuit */}
      <path d="M160 104 L200 96 L240 104 L228 140 L172 140 Z" fill="url(#ci-plate)" opacity="0.9" />
      <path d="M200 100 v34 M186 118 h28" stroke="#22e6ff" strokeOpacity="0.9" filter="url(#ci-glow)" />
      <circle cx="200" cy="134" r="4" fill="#9d5cff" filter="url(#ci-glow)" />

      {/* visor band */}
      <path d="M86 188 C 140 170, 260 170, 314 188 L306 248 C 256 236, 144 236, 94 248 Z" fill="url(#ci-visor)" stroke="#22e6ff" strokeOpacity="0.5" />

      {/* anime eyes */}
      <g filter="url(#ci-glow)">
        <path d="M118 214 C 124 186, 168 180, 180 206 C 182 230, 168 246, 148 246 C 128 246, 116 232, 118 214 Z" fill="url(#ci-eye)" />
        <path d="M282 214 C 276 186, 232 180, 220 206 C 218 230, 232 246, 252 246 C 272 246, 284 232, 282 214 Z" fill="url(#ci-eye)" />
      </g>
      <ellipse cx="152" cy="216" rx="7" ry="18" fill="#040818" />
      <ellipse cx="248" cy="216" rx="7" ry="18" fill="#040818" />
      <circle cx="140" cy="204" r="6" fill="#fff" />
      <circle cx="236" cy="204" r="6" fill="#fff" />
      <circle cx="162" cy="232" r="2.5" fill="#fff" opacity="0.8" />
      <circle cx="258" cy="232" r="2.5" fill="#fff" opacity="0.8" />
      <path d="M114 196 C 132 176, 166 176, 184 196" stroke="#e8f3ff" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M286 196 C 268 176, 234 176, 216 196" stroke="#e8f3ff" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* nose + mouth */}
      <path d="M192 262 h16 l-8 9 z" fill="#ff2bd6" />
      <path d="M200 271 c 0 10, -12 14, -18 8 M200 271 c 0 10, 12 14, 18 8" stroke="#8d9ac0" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* whiskers */}
      <g stroke="#22e6ff" strokeOpacity="0.75" strokeWidth="1.5" filter="url(#ci-glow)">
        <path d="M120 266 L46 254 M120 276 L44 282 M124 286 L58 306" />
        <path d="M280 266 L354 254 M280 276 L356 282 M276 286 L342 306" />
      </g>

      {/* cheek marks */}
      <path d="M96 252 l14 -6 M100 262 l14 -6" stroke="#ff3b5c" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M304 252 l-14 -6 M300 262 l-14 -6" stroke="#ff3b5c" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
