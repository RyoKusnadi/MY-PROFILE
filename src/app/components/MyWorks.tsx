import { MyWorksClient } from './MyWorks.client';

type GitHubRepo = {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  homepage?: string;
  fork: boolean;
  archived: boolean;
  updated_at: string;
  stargazers_count: number;
};

type MediumPost = {
  title: string;
  link: string;
  pubDate: string;
};

const EXCLUDED_REPO_NAMES = new Set(['crypto-snapshot-cli']);

function mentionsHiddenTopic(value: string | null | undefined): boolean {
  if (!value) return false;
  const normalized = value.toLowerCase();
  return (
    normalized.includes('crypto') ||
    normalized.includes('stockbit') ||
    normalized.includes('us stock')
  );
}

function isHiddenRepo(repo: GitHubRepo): boolean {
  if (EXCLUDED_REPO_NAMES.has(repo.name.toLowerCase())) {
    return true;
  }

  return (
    mentionsHiddenTopic(repo.name) ||
    mentionsHiddenTopic(repo.description) ||
    mentionsHiddenTopic(repo.homepage)
  );
}

async function fetchRepos(): Promise<GitHubRepo[]> {
  try {
    const res = await fetch('https://api.github.com/users/RyoKusnadi/repos?sort=updated&per_page=100', {
      next: { revalidate: 60 * 60 }, // cache for 1h
      headers: { Accept: 'application/vnd.github+json' },
    });

    if (!res.ok) {
      return [];
    }

    const data = (await res.json()) as GitHubRepo[];
    const filtered = data.filter((repo) => !repo.fork && !repo.archived && !isHiddenRepo(repo));
    filtered.sort((a, b) => {
      if (b.stargazers_count !== a.stargazers_count) {
        return b.stargazers_count - a.stargazers_count;
      }
      return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
    });
    return filtered.slice(0, 6);
  } catch {
    return [];
  }
}

async function fetchMediumPosts(): Promise<MediumPost[]> {
  try {
    const res = await fetch(
      'https://api.rss2json.com/v1/api.json?rssx_url=https://medium.com/feed/@ryo.kusnadi',
      { next: { revalidate: 60 * 60 } }
    );

    if (!res.ok) {
      return [];
    }

    const data = await res.json();
    if (!data.items) return [];

    return data.items
      .filter((item: { title?: string; link?: string }) => {
        return !mentionsHiddenTopic(item.title) && !mentionsHiddenTopic(item.link);
      })
      .slice(0, 3)
      .map((item: { title: string; link: string; pubDate: string }) => ({
        title: item.title,
        link: item.link,
        pubDate: item.pubDate,
      }));
  } catch {
    return [];
  }
}

export const revalidate = 60 * 30; // revalidate page every 30 minutes

export default async function MyWorks() {
  const [repos, mediumPosts] = await Promise.all([fetchRepos(), fetchMediumPosts()]);
  return <MyWorksClient repos={repos} mediumPosts={mediumPosts} />;
}