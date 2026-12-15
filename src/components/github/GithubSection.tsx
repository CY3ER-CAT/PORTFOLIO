import Image from "next/image";
import { GitFork, Star, ExternalLink, AlertCircle } from "lucide-react";
import { getGithubSnapshot } from "@/lib/github";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { formatDate } from "@/utils";

const LANG_COLORS: Record<string, string> = {
  Python: "#22e6ff", Java: "#ff2bd6", TypeScript: "#6fa8ff", JavaScript: "#f7df1e", Go: "#39f5a0", "C#": "#9d5cff", HTML: "#ff3b5c",
};

/** Server component: live GitHub data (cached hourly) with an honest static fallback. */
export async function GithubSection() {
  const data = await getGithubSnapshot();
  const totalLang = data?.languages.reduce((a, b) => a + b.count, 0) ?? 0;

  return (
    <section id="github" aria-labelledby="github-title" className="section">
      <div className="container-x">
        <SectionHeading
          id="github-title"
          index="07"
          kicker="Telemetry // GitHub"
          title="Development"
          accent="activity."
          description="Pulled live from the GitHub API and cached for an hour. If the API is unavailable, only verified links are shown — never estimated numbers."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
          <div className="glass hud flex flex-col gap-5 p-6">
            <div className="flex items-center gap-4">
              {data?.profile.avatarUrl ? (
                <Image src={data.profile.avatarUrl} alt={`GitHub avatar of ${siteConfig.owner}`} width={64} height={64} className="rounded-full border border-cyan/50" />
              ) : (
                <span className="grid h-16 w-16 place-items-center rounded-full border border-cyan/50"><GithubIcon size={28} /></span>
              )}
              <div>
                <p className="font-head text-lg font-bold">{data?.profile.name ?? siteConfig.owner}</p>
                <a href={siteConfig.github.profileUrl} target="_blank" rel="noopener noreferrer" className="font-mono text-sm text-cyan hover:underline">@{siteConfig.github.username}</a>
              </div>
            </div>
            {data ? (
              <dl className="grid grid-cols-3 gap-2 text-center">
                {[["Repos", data.profile.publicRepos], ["Followers", data.profile.followers], ["Following", data.profile.following]].map(([k, v]) => (
                  <div key={k} className="border border-line/60 p-3">
                    <dt className="font-mono text-[10px] uppercase tracking-widest text-faint">{k}</dt>
                    <dd className="font-display text-xl text-ink">{v}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="flex gap-2 text-sm text-muted"><AlertCircle size={16} className="mt-0.5 shrink-0 text-alert" aria-hidden /> Live statistics are temporarily unavailable.</p>
            )}
            {data && totalLang > 0 && (
              <div>
                <p className="label-mono mb-3">{"// Primary languages (public repos)"}</p>
                <div className="flex h-2 overflow-hidden rounded-full">
                  {data.languages.map((l) => (
                    <span key={l.language} style={{ width: `${(l.count / totalLang) * 100}%`, background: LANG_COLORS[l.language] ?? "#8d9ac0" }} />
                  ))}
                </div>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                  {data.languages.map((l) => (
                    <li key={l.language} className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full" style={{ background: LANG_COLORS[l.language] ?? "#8d9ac0" }} />
                      {l.language} <span className="text-faint">{l.count}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <a href={siteConfig.github.profileUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-auto">
              <GithubIcon size={16} /> View GitHub profile
            </a>
          </div>

          <div className="flex flex-col gap-6">
            <ul className="grid gap-4 sm:grid-cols-2">
              {(data?.repos.length
                ? data.repos.map((r) => ({ name: r.name, url: r.url, desc: r.description, lang: r.language, stars: r.stars, forks: r.forks, date: r.pushedAt }))
                : projects.filter((p) => p.repo).slice(0, 6).map((p) => ({ name: p.repo!.split("/").pop()!, url: p.repo!, desc: p.tagline, lang: null, stars: null, forks: null, date: p.lastCommit ?? null }))
              ).map((r) => (
                <li key={r.url}>
                  <a href={r.url} target="_blank" rel="noopener noreferrer" className="neon-border group flex h-full flex-col gap-2 rounded-lg bg-panel/70 p-5">
                    <span className="flex items-center justify-between font-mono text-sm font-semibold text-ink group-hover:text-cyan">
                      {r.name} <ExternalLink size={14} aria-hidden />
                    </span>
                    {r.desc && <span className="line-clamp-2 text-xs text-muted">{r.desc}</span>}
                    <span className="mt-auto flex flex-wrap items-center gap-3 pt-2 font-mono text-[10px] text-faint">
                      {r.lang && <span style={{ color: LANG_COLORS[r.lang] }}>● {r.lang}</span>}
                      {r.stars !== null && <span className="flex items-center gap-1"><Star size={11} aria-hidden />{r.stars}</span>}
                      {r.forks !== null && <span className="flex items-center gap-1"><GitFork size={11} aria-hidden />{r.forks}</span>}
                      {r.date && <span>updated {formatDate(r.date.slice(0, 10))}</span>}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <figure className="glass hud overflow-hidden p-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={siteConfig.github.contributionGraph}
                alt="Contribution graph committed by Njbalamani to their GitHub profile repository"
                className="h-auto w-full"
                loading="lazy"
                width={749}
                height={195}
              />
              <figcaption className="mt-2 font-mono text-[10px] uppercase tracking-widest text-faint">Source: github.com/Njbalamani/Njbalamani · contribution-graph.svg</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
