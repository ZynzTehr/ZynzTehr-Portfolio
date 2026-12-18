let homePromise: Promise<typeof import("../pages/Home")> | null = null;

/**
 * Shared, memoized import of the Home chunk (used by the route and the
 * prefetches). A failed import is forgotten, so the next call fetches again.
 */
export function loadHome(): Promise<typeof import("../pages/Home")> {
  homePromise ??= import("../pages/Home").catch((error: unknown) => {
    homePromise = null;
    throw error;
  });
  return homePromise;
}
