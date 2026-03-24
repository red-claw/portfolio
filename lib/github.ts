export interface Project {
  name: string;
  description: string | null;
  url: string;
  liveUrl?: string;
  language: string | null;
  stars: number;
  updatedAt: string;
  featured?: boolean;
  tags?: string[];
}

interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  fork: boolean;
  archived: boolean;
  private: boolean;
}

const GITHUB_ACCOUNTS = ["red-claw", "thegodshatetexas"];

const EXCLUDE_NAMES = new Set([
  "2014-Portfolio",
  ".github",
]);

const EXCLUDE_PATTERNS = [/\.github\.io$/, /^\.github$/];

function shouldExclude(repo: GitHubRepo): boolean {
  if (repo.fork) return true;
  if (repo.archived) return true;
  if (repo.private) return true;
  if (EXCLUDE_NAMES.has(repo.name)) return true;
  if (EXCLUDE_PATTERNS.some((p) => p.test(repo.name))) return true;
  return false;
}

async function fetchUserRepos(username: string): Promise<GitHubRepo[]> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  const token = process.env.GITHUB_TOKEN;
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(
    `https://api.github.com/users/${username}/repos?type=public&sort=updated&per_page=100`,
    {
      headers,
      next: { revalidate: 60 },
    }
  );

  if (!res.ok) {
    console.error(`GitHub API error for ${username}: ${res.status}`);
    return [];
  }

  return res.json() as Promise<GitHubRepo[]>;
}

export async function getProjects(): Promise<Project[]> {
  // Fetch from both accounts in parallel
  const results = await Promise.allSettled(
    GITHUB_ACCOUNTS.map((account) => fetchUserRepos(account))
  );

  const allRepos: GitHubRepo[] = [];
  for (const result of results) {
    if (result.status === "fulfilled") {
      allRepos.push(...result.value);
    }
  }

  // Deduplicate by name (same repo can appear in both accounts)
  const seen = new Set<string>();
  const unique = allRepos.filter((repo) => {
    if (seen.has(repo.name)) return false;
    seen.add(repo.name);
    return true;
  });

  // Filter and sort
  return unique
    .filter((repo) => !shouldExclude(repo))
    .sort(
      (a, b) =>
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    )
    .map((repo) => ({
      name: repo.name,
      description: repo.description,
      url: repo.html_url,
      language: repo.language,
      stars: repo.stargazers_count,
      updatedAt: repo.updated_at,
    }));
}
