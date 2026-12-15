import type { Project } from "@/types";
import { accentHex, cn } from "@/utils";

/**
 * Procedural, animated emblem for each project — original artwork that stands
 * in for screenshots (none are published, and fake ones are never used).
 */
export function ProjectEmblem({ project, className }: { project: Project; className?: string }) {
  const c = accentHex[project.accent];
  const id = `emb-${project.slug}`;
  return (
    <svg
      viewBox="0 0 200 120"
      className={cn("h-full w-full", className)}
      role="img"
      aria-label={`Abstract emblem for ${project.title} (illustration, not a screenshot)`}
      style={{ color: c }}
    >
      <defs>
        <radialGradient id={`${id}-bg`} cx="0.5" cy="0.55" r="0.7">
          <stop offset="0" stopColor={c} stopOpacity="0.28" />
          <stop offset="1" stopColor="#03040a" stopOpacity="0" />
        </radialGradient>
        <pattern id={`${id}-grid`} width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M10 0H0V10" fill="none" stroke={c} strokeOpacity="0.08" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="200" height="120" fill={`url(#${id}-grid)`} />
      <rect width="200" height="120" fill={`url(#${id}-bg)`} />
      <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
        <Motif motif={project.motif} />
      </g>
      <text x="8" y="114" fontFamily="monospace" fontSize="6" fill={c} opacity="0.7" letterSpacing="1">
        {project.slug.toUpperCase()} · {project.category.toUpperCase()}
      </text>
    </svg>
  );
}

function Motif({ motif }: { motif: Project["motif"] }) {
  switch (motif) {
    case "code":
      return (
        <>
          <path d="M72 40 L52 60 L72 80" strokeWidth="3" />
          <path d="M128 40 L148 60 L128 80" strokeWidth="3" />
          <path d="M108 34 L92 86" strokeWidth="3" stroke="#ff2bd6" />
          <path className="emb-dash" d="M40 96 H160" strokeDasharray="4 6" opacity="0.6" />
          <rect x="44" y="26" width="112" height="68" rx="4" opacity="0.25" />
        </>
      );
    case "radar":
      return (
        <>
          {[14, 26, 38].map((r) => (
            <circle key={r} cx="100" cy="58" r={r} opacity="0.45" />
          ))}
          <path d="M100 20 V96 M62 58 H138" opacity="0.3" />
          <g className="emb-spin" style={{ transformOrigin: "100px 58px" }}>
            <path d="M100 58 L100 20 A38 38 0 0 1 133 39 Z" fill="currentColor" fillOpacity="0.25" stroke="none" />
            <path d="M100 58 L100 20" strokeWidth="2" />
          </g>
          <circle className="emb-pulse" cx="118" cy="44" r="3" fill="#ff3b5c" stroke="none" />
        </>
      );
    case "hook":
      return (
        <>
          <rect x="54" y="36" width="64" height="44" rx="3" opacity="0.6" />
          <path d="M54 38 L86 62 L118 38" opacity="0.6" />
          <path d="M140 22 V64 a14 14 0 0 1 -28 0 v-6 l8 6" strokeWidth="2.5" stroke="#ff3b5c" />
          <path className="emb-dash" d="M140 22 V8" strokeDasharray="2 3" />
          <path d="M60 92 h80" strokeDasharray="1 4" opacity="0.5" />
        </>
      );
    case "eye":
      return (
        <>
          <path d="M40 60 Q100 14 160 60 Q100 106 40 60 Z" strokeWidth="2" />
          <circle cx="100" cy="60" r="18" />
          <circle className="emb-pulse" cx="100" cy="60" r="7" fill="currentColor" stroke="none" />
          <path className="emb-scan" d="M40 60 H160" stroke="#ff2bd6" opacity="0.8" />
          <path d="M70 92 h20 M110 92 h20" strokeWidth="5" opacity="0.4" />
        </>
      );
    case "pipeline":
      return (
        <>
          {[40, 80, 120, 160].map((x, i) => (
            <rect key={x} x={x - 12} y="48" width="24" height="24" rx="3" opacity={0.5 + i * 0.12} />
          ))}
          <path className="emb-dash" d="M52 60 H68 M92 60 H108 M132 60 H148" strokeDasharray="3 3" strokeWidth="2" />
          <path d="M80 48 V30 H160 V48" opacity="0.35" />
          <circle className="emb-pulse" cx="160" cy="60" r="4" fill="#39f5a0" stroke="none" />
        </>
      );
    case "grid":
      return (
        <>
          <path d="M100 18 L78 98 M100 18 L122 98 M84 72 H116 M88 52 H112 M92 36 H108 M84 72 L112 52 M116 72 L88 52" strokeWidth="1.6" />
          <path d="M20 48 Q60 40 88 52 M112 52 Q140 40 180 48" opacity="0.5" />
          <path className="emb-dash" d="M20 80 Q60 70 84 72 M116 72 Q140 70 180 80" strokeDasharray="3 4" stroke="#ff3b5c" />
        </>
      );
    case "lens":
      return (
        <>
          <path d="M36 88 L60 70 L80 78 L104 50 L124 62 L150 34" opacity="0.6" />
          <circle cx="104" cy="56" r="24" strokeWidth="2.5" />
          <path d="M121 73 L146 98" strokeWidth="5" />
          <circle className="emb-pulse" cx="104" cy="50" r="3.5" fill="#ff3b5c" stroke="none" />
        </>
      );
    case "puzzle":
      return (
        <>
          <rect x="36" y="24" width="128" height="76" rx="5" opacity="0.5" />
          <path d="M36 38 H164" opacity="0.5" />
          <circle cx="44" cy="31" r="2" /> <circle cx="52" cy="31" r="2" />
          <path d="M84 52 h12 a6 6 0 1 1 8 0 h12 v12 a6 6 0 1 1 0 8 v12 h-32 z" strokeWidth="2" />
          <path className="emb-scan" d="M36 70 H164" stroke="#22e6ff" opacity="0.7" />
        </>
      );
    case "wave":
      return (
        <>
          <path
            className="emb-dash"
            d="M20 60 L40 60 L48 40 L56 82 L64 30 L72 90 L80 50 L88 66 L96 60 L180 60"
            strokeDasharray="200"
            strokeWidth="2"
          />
          <ellipse cx="140" cy="56" rx="22" ry="28" opacity="0.6" />
          <path d="M130 52 h6 M144 52 h6 M134 68 q6 4 12 0" opacity="0.6" />
          <path d="M118 28 L162 84" stroke="#ff3b5c" strokeWidth="1" opacity="0.8" />
        </>
      );
    case "key":
      return (
        <>
          <circle cx="70" cy="60" r="18" strokeWidth="2.5" />
          <circle cx="70" cy="60" r="6" />
          <path d="M88 60 H150 M134 60 v12 M146 60 v8" strokeWidth="2.5" />
          {[
            [160, 30],
            [176, 52],
            [168, 92],
          ].map(([x, y]) => (
            <circle key={x} className="emb-pulse" cx={x} cy={y} r="3" fill="#ff2bd6" stroke="none" />
          ))}
          <path d="M150 60 L160 30 M150 60 L176 52 M150 60 L168 92" opacity="0.4" strokeDasharray="2 3" />
        </>
      );
    case "chart":
      return (
        <>
          {[
            [50, 50, 30],
            [70, 40, 26],
            [90, 56, 22],
            [110, 34, 34],
            [130, 28, 24],
            [150, 20, 30],
          ].map(([x, y, h], i) => (
            <g key={x} opacity={0.55 + i * 0.07}>
              <path d={`M${x} ${y - 8} V${y + h + 8}`} />
              <rect x={x - 5} y={y} width="10" height={h} fill="currentColor" fillOpacity={i % 2 ? 0.35 : 0} />
            </g>
          ))}
          <path className="emb-dash" d="M40 90 L70 76 L100 82 L130 58 L160 44" strokeDasharray="3 3" stroke="#ff2bd6" />
        </>
      );
    case "orb":
      return (
        <>
          <circle cx="100" cy="60" r="22" strokeWidth="2" />
          <circle className="emb-pulse" cx="100" cy="60" r="10" fill="currentColor" fillOpacity="0.5" stroke="none" />
          <g className="emb-spin" style={{ transformOrigin: "100px 60px" }}>
            <ellipse cx="100" cy="60" rx="52" ry="16" opacity="0.5" />
            <circle cx="152" cy="60" r="3" fill="#22e6ff" stroke="none" />
          </g>
          <ellipse cx="100" cy="60" rx="40" ry="40" opacity="0.15" />
        </>
      );
    case "timeline":
    default:
      return (
        <>
          <path d="M24 60 H176" opacity="0.5" />
          {[40, 72, 104, 136, 164].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy="60" r={i === 2 ? 6 : 4} fill={i === 2 ? "#ff3b5c" : "none"} />
              <path d={`M${x} ${i % 2 ? 66 : 54} V${i % 2 ? 84 : 36}`} opacity="0.5" />
              <rect x={x - 12} y={i % 2 ? 84 : 26} width="24" height="10" rx="2" opacity="0.45" />
            </g>
          ))}
          <path className="emb-dash" d="M24 60 H176" strokeDasharray="6 10" strokeWidth="2.5" />
        </>
      );
  }
}
