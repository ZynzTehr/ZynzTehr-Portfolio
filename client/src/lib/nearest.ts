import { projects, type Project } from "../data/projects";

/**
 * Orders every system for the not-found page's ring: the ones whose name or
 * topic is close to the dead address first (closest first, ties by recency),
 * then the rest by recency, as `projects` already is.
 */

export interface Ranked {
  /** Every project, in ring order. */
  ring: Project[];
  /** The closest system, when one is close enough to name. */
  match: { project: Project; by: "name" | "topic" } | null;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const compact = (slug: string) => slug.replace(/-/g, "");

function editDistance(a: string, b: string): number {
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = row;
  }
  return prev[b.length];
}

/** 0 exact name, 1 a topic, prefix or whole word, otherwise the edit distance. */
function score(query: string, project: Project): { score: number; by: "name" | "topic" } {
  const names = [...new Set([project.id, project.rawName, project.name].map(slugify))];
  if (names.some((n) => n === query || compact(n) === compact(query)))
    return { score: 0, by: "name" };
  if (project.topics.some((t) => slugify(t) === query)) return { score: 1, by: "topic" };
  const words = query.split("-").filter((w) => w.length >= 5);
  const near = names.some(
    (n) =>
      (query.length >= 4 && n.startsWith(query)) ||
      (n.length >= 4 && query.startsWith(n)) ||
      words.some((w) => n.split("-").includes(w)),
  );
  if (near) return { score: 1, by: "name" };
  const distance = Math.min(
    ...names.flatMap((n) => [editDistance(query, n), editDistance(compact(query), compact(n))]),
  );
  return { score: distance, by: "name" };
}

export function rankSystems(pathname: string): Ranked {
  const segment = pathname.split("/").filter(Boolean).pop() ?? "";
  let decoded = segment;
  try {
    decoded = decodeURIComponent(segment);
  } catch {
    // A malformed escape: match on the raw text.
  }
  const query = slugify(decoded);
  if (!query) return { ring: projects, match: null };

  const limit = Math.max(2, Math.floor(0.4 * query.length));
  const scored = projects.map((project) => ({ project, ...score(query, project) }));
  // Array sort is stable, so ties keep the recency order of `projects`.
  const close = scored.filter((s) => s.score <= limit).sort((a, b) => a.score - b.score);
  const rest = scored.filter((s) => s.score > limit);
  return {
    ring: [...close, ...rest].map((s) => s.project),
    match: close.length ? { project: close[0].project, by: close[0].by } : null,
  };
}

// Self-check against the committed projects.json, in development only.
if (import.meta.env.DEV) {
  const first = (path: string) => rankSystems(path).match?.project.id ?? null;
  const cases: [string, string | null][] = [
    ["/flet-puls", "fleet-pulse"],
    ["/fleetpulse", "fleet-pulse"],
    ["/offline-first", "fleet-pulse"],
    ["/glsl", "zynztehr-profile"],
    ["/vscode", "vscode-fx"],
    ["/tic-tac-toe-ai", "tic-tac-toe"],
    ["/about", null],
    ["/web", null],
    ["/the", null],
    ["/line", null],
    ["/xyz123", null],
  ];
  for (const [path, expected] of cases) {
    console.assert(first(path) === expected, `rankSystems(${path}) gave ${first(path)}`);
  }
  const ticTacToe = rankSystems("/tic-tac-toe-ai")
    .ring.slice(0, 2)
    .map((p) => p.id);
  console.assert(
    ticTacToe[1] === "tic-tac-toe-withai",
    `tic-tac-toe ring gave ${ticTacToe.join(", ")}`,
  );
}
