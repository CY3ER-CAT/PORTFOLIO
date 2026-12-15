import "server-only";
import { cacheLife } from "next/cache";
import { siteConfig } from "@/config/site";

export type GithubRepo = {
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  pushedAt: string;
  fork: boolean;
};

export type GithubSnapshot = {
  profile: {
    name: string | null;
    avatarUrl: string;
    publicRepos: number;
    followers: number;
    following: number;
    bio: string | null;
  };
  repos: GithubRepo[];
  /** Primary-language counts across non-fork public repos, as reported by GitHub. */
  languages: { language: string; count: number }[];
  fetchedAt: string;
};

const API = "https://api.github.com";

function headers(): HeadersInit {
  const h: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "cy3er-cat-portfolio",
  };
  // Optional: raises the rate limit from 60 to 5,000 req/h. Never exposed to the client.
  if (process.env.GITHUB_TOKEN) h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return h;
}

async function getJson<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API}${path}`, { headers: headers(), signal: AbortSignal.timeout(8000) });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

type ApiUser = {
  name: string | null;
  avatar_url: string;
  public_repos: number;
  followers: number;
  following: number;
  bio: string | null;
};
type ApiRepo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
};

/**
 * Live GitHub data, cached for hours. Returns null when the API is unreachable
 * or rate-limited — the UI then shows only verified static links, never guesses.
 */
export async function getGithubSnapshot(): Promise<GithubSnapshot | null> {
  "use cache";
  cacheLife("hours");

  const user = siteConfig.github.username;
  const [profile, repos] = await Promise.all([
    getJson<ApiUser>(`/users/${user}`),
    getJson<ApiRepo[]>(`/users/${user}/repos?per_page=100&sort=pushed`),
  ]);
  if (!profile || !Array.isArray(repos)) return null;

  const own = repos.filter((r) => !r.fork);
  const langMap = new Map<string, number>();
  for (const r of own) if (r.language) langMap.set(r.language, (langMap.get(r.language) ?? 0) + 1);

  return {
    profile: {
      name: profile.name,
      avatarUrl: profile.avatar_url,
      publicRepos: profile.public_repos,
      followers: profile.followers,
      following: profile.following,
      bio: profile.bio,
    },
    repos: own.slice(0, 6).map((r) => ({
      name: r.name,
      url: r.html_url,
      description: r.description,
      language: r.language,
      stars: r.stargazers_count,
      forks: r.forks_count,
      pushedAt: r.pushed_at,
      fork: r.fork,
    })),
    languages: [...langMap.entries()]
      .map(([language, count]) => ({ language, count }))
      .sort((a, b) => b.count - a.count),
    fetchedAt: new Date().toISOString(),
  };
}

export async function getCopyrightYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
