import React, { useEffect, useRef, type ReactNode } from "react";
import BrandMark from "./BrandMark";
import { projects } from "../data/projects";
import { shownPath } from "../lib/shownPath";
import { useDocumentTitle } from "../lib/useDocumentTitle";

/**
 * The outermost safety net. A render error anywhere lands here, outside Router
 * and Layout, so every effect (cursor fluid, ripple, rain, globe) unmounts with
 * the tree. What remains is static: the words, two actions, the mark with its
 * ring dashed and still, and every system as plain links, so the work stays
 * reachable even if the fault repeats. No gsap, no canvas, no WebGL, and no
 * lazy chunk: this file ships in the entry bundle.
 *
 * A code chunk that does not load (a tab still on an older build after a
 * deploy, or a dropped connection) reloads the page once. Only a second failure
 * within the window shows its sheet.
 */

const RELOAD_KEY = "zt-chunk-reload";
const RELOAD_WINDOW_MS = 30_000;
/** Chromium, Firefox and Safari's messages for a module script that did not load. */
const CHUNK_ERROR =
  /dynamically imported module|Importing a module script failed|not a valid JavaScript MIME type/i;

type Kind = "fault" | "chunk" | "reloading";

/** Pure read, so it is safe during render: may this chunk failure reload the page? */
function mayReload(): boolean {
  // Offline, a reload only trades this sheet for the browser's own error page.
  if (!navigator.onLine) return false;
  try {
    const last = Number(window.sessionStorage.getItem(RELOAD_KEY) ?? 0);
    return Date.now() - last > RELOAD_WINDOW_MS;
  } catch {
    return false; // No storage: never risk a reload loop.
  }
}

const COPY: Record<Kind, { kicker: string; title: string; line: string }> = {
  fault: {
    kicker: "ZYNZTEHR // FAULT",
    title: "This page stopped working",
    line: "The site hit an error while drawing this view. Reload to try again, or open any system from the list below.",
  },
  chunk: {
    kicker: "ZYNZTEHR // FAULT",
    title: "Part of the site did not load",
    line: "Its code did not reach this browser. Check the connection and reload, or open any system from the list below.",
  },
  reloading: {
    kicker: "ZYNZTEHR // NEW BUILD",
    title: "Loading the latest build",
    line: "The page reloads on its own.",
  },
};

const FaultSheet: React.FC<{ kind: Kind; errorName: string }> = ({ kind, errorName }) => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const copy = COPY[kind];
  const reloading = kind === "reloading";
  useDocumentTitle(`${copy.title} | Jorge Bucio`);

  useEffect(() => {
    // The crash may have happened far down the page; the sheet starts at its top.
    window.scrollTo(0, 0);
    titleRef.current?.focus({ preventScroll: true });
  }, [kind]);

  return (
    <main className={reloading ? "fault fault--reloading" : "fault"} aria-labelledby="fault-title">
      <div className="fault__head">
        <div className="fault__words">
          <p className="chapter-kicker fault__kicker">{copy.kicker}</p>
          <h1 id="fault-title" ref={titleRef} tabIndex={-1} className="font-display fault__title">
            {copy.title}
          </h1>
          <p className="fault__line" role={reloading ? "status" : undefined}>
            {copy.line}
          </p>
          {reloading ? null : (
            // The pixel buttons' look without their canvas: nothing here draws.
            <div className="fault__actions">
              <span className="pixel-ripple-wrapper">
                <button
                  type="button"
                  className="pixel-btn pixel-btn--primary pixel-btn--lg"
                  onClick={() => window.location.reload()}
                >
                  <span className="pixel-btn__label">Reload</span>
                </button>
              </span>
              <span className="pixel-ripple-wrapper">
                <a className="pixel-btn pixel-btn--secondary pixel-btn--md" href="/">
                  <span className="pixel-btn__label">Start over</span>
                </a>
              </span>
            </div>
          )}
        </div>
        <div className="fault__mark">
          {/* Whole while a new build loads; otherwise its ring is dashed and still. */}
          <BrandMark size={220} className={reloading ? undefined : "is-fault"} />
        </div>
      </div>

      {reloading ? null : (
        <>
          <dl className="fault__telemetry font-telemetry">
            <div>
              <dt>ROUTE</dt>
              <dd>{shownPath(window.location.hash.slice(1).split("?")[0] || "/")}</dd>
            </div>
            <div>
              <dt>ERROR</dt>
              <dd>{errorName}</dd>
            </div>
          </dl>

          <section className="fault__systems" aria-labelledby="fault-systems-title">
            <h2 id="fault-systems-title" className="font-display fault__systems-title">
              All {projects.length} systems
            </h2>
            <ul className="fault__list">
              {projects.map((p) => (
                <li key={p.id} className="fault__system">
                  <span className="fault__system-name">{p.name}</span>
                  <span className="font-telemetry fault__system-status">
                    {p.liveUrl ? "LIVE" : "SOURCE ONLY"}
                  </span>
                  <span className="fault__system-links">
                    {p.liveUrl ? (
                      <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">
                        Open live build
                        <span className="sr-only"> for {p.name} (opens in a new tab)</span>
                      </a>
                    ) : null}
                    <a href={p.githubUrl} target="_blank" rel="noopener noreferrer">
                      View source
                      <span className="sr-only"> for {p.name} (opens in a new tab)</span>
                    </a>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </main>
  );
};

interface FaultBoundaryProps {
  children: ReactNode;
}

interface FaultBoundaryState {
  errorName: string | null;
  kind: Kind;
}

export default class FaultBoundary extends React.Component<FaultBoundaryProps, FaultBoundaryState> {
  state: FaultBoundaryState = { errorName: null, kind: "fault" };

  static getDerivedStateFromError(error: unknown): FaultBoundaryState {
    const name = error instanceof Error ? error.name : "Error";
    const message = error instanceof Error ? error.message : String(error);
    if (!CHUNK_ERROR.test(message)) return { errorName: name, kind: "fault" };
    return { errorName: name, kind: mayReload() ? "reloading" : "chunk" };
  }

  // Runs once per error, even in StrictMode, so the reload decision lives here.
  componentDidCatch() {
    if (this.state.kind !== "reloading") return;
    try {
      window.sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
    } catch {
      this.setState({ kind: "chunk" });
      return;
    }
    window.location.reload();
  }

  componentDidMount() {
    window.addEventListener("hashchange", this.retry);
  }

  componentWillUnmount() {
    window.removeEventListener("hashchange", this.retry);
  }

  /** Back or Forward away from a broken route tries the app again. */
  retry = () => {
    if (this.state.errorName !== null && this.state.kind !== "reloading") {
      this.setState({ errorName: null, kind: "fault" });
    }
  };

  render() {
    const { errorName, kind } = this.state;
    if (errorName === null) return this.props.children;
    return <FaultSheet kind={kind} errorName={errorName} />;
  }
}
