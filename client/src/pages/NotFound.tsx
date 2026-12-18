import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { MarkArt } from "../components/BrandMark";
import { RING, SAT_T } from "../components/markGeometry";
import { GithubIcon } from "../components/Icon";
import PixelButton from "../components/fx/PixelButton";
import { formatProjectDate, projects } from "../data/projects";
import { splashUnlessPressed } from "../lib/clickRipple";
import { gsap } from "../lib/gsap";
import { loadHome } from "../lib/loadHome";
import { DUR, EASE } from "../lib/motion";
import { rankSystems } from "../lib/nearest";
import { launchCover } from "../lib/routeCover";
import { shownPath } from "../lib/shownPath";
import { useDocumentTitle } from "../lib/useDocumentTitle";
import { prefersReducedMotion, useReducedMotion } from "../lib/useReducedMotion";

/**
 * Not found. The mark locks on, its own ring widens into an orbit that holds
 * one dot per system, and its satellite leaves its berth to park on the system
 * closest to the dead address. Turning the ring brings every other system under
 * the satellite. Return to orbit folds it all back into the mark, which takes
 * the route cover's first pose at the centre of the screen, so the Launch cover
 * opens from it and DevHud docks it in the HUD hex.
 */

/** The orbit is the mark's own ring at four times its size. */
const ORBIT = 4;
const TAU = Math.PI * 2;
/** The satellite's place on the mark's ring, as a parameter angle. */
const BERTH = SAT_T * TAU;
const TILT = `rotate(${RING.rotate} ${RING.cx} ${RING.cy})`;
/** The scene's viewBox width; the mark is 120 of it, centred. */
const SCENE_W = 342;
/** RouteCover starts its 132px mark at scale 0.35 (RouteCover.tsx). */
const COVER_MARK_START = 132 * 0.35;
const LIVE_COUNT = projects.filter((p) => Boolean(p.liveUrl)).length;

/** A point on the ring at parameter angle a and scale s, before the ring's tilt. */
function ringXY(a: number, s: number) {
  return { x: RING.cx + RING.rx * s * Math.cos(a), y: RING.cy - RING.ry * s * Math.sin(a) };
}

/** Arc length round the ring, clockwise from the berth, so slots sit evenly. */
const SAMPLES = 720;
const ARC: number[] = [0];
for (let i = 1, prev = ringXY(BERTH, 1); i <= SAMPLES; i++) {
  const p = ringXY(BERTH - (i / SAMPLES) * TAU, 1);
  ARC.push(ARC[i - 1] + Math.hypot(p.x - prev.x, p.y - prev.y));
  prev = p;
}

/** The parameter angle a fraction u of the way round, clockwise from the berth. */
function angleAt(u: number): number {
  const target = (((u % 1) + 1) % 1) * ARC[SAMPLES];
  let lo = 0;
  let hi = SAMPLES;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (ARC[mid] <= target) lo = mid;
    else hi = mid;
  }
  const f = (target - ARC[lo]) / (ARC[hi] - ARC[lo] || 1);
  return BERTH - ((lo + f) / SAMPLES) * TAU;
}

/** Where the route cover centres its mark (the viewport centre). */
function coverCentre() {
  const r = document.querySelector(".route-cover__center")?.getBoundingClientRect();
  return r && r.width > 0
    ? { x: r.left + r.width / 2, y: r.top + r.height / 2 }
    : { x: window.innerWidth / 2, y: window.innerHeight / 2 };
}

/** Later dead addresses in the session (and Back from Home) arrive settled. */
let introPlayed = false;

const CourseCorrection: React.FC<{ pathname: string }> = ({ pathname }) => {
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();
  const { ring, match } = useMemo(() => rankSystems(pathname), [pathname]);
  const n = ring.length;
  const [sel, setSel] = useState<number | null>(match ? 0 : null);
  const [status, setStatus] = useState("");

  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<SVGEllipseElement>(null);
  const dotsRef = useRef<SVGGElement>(null);
  const satRef = useRef<SVGGElement>(null);
  const hitRef = useRef<SVGEllipseElement>(null);
  /** The animated state: ring scale, satellite scale and how far the ring has turned. */
  const geo = useRef({ ring: 1, sat: 1, offset: 0 });
  const ctxRef = useRef<gsap.Context | null>(null);
  const introRef = useRef<gsap.core.Timeline | null>(null);
  const stepRef = useRef<gsap.core.Tween | null>(null);
  const selRef = useRef(sel);
  /** The offset the ring is turning to (whole slots); rapid steps add to it. */
  const targetRef = useRef(0);
  const launchingRef = useRef(false);
  const mountedRef = useRef(true);
  const statusTimer = useRef<number | undefined>(undefined);
  const swipeRef = useRef<{ id: number; x: number; y: number } | null>(null);

  useDocumentTitle("Page not found | Jorge Bucio");

  /** Writes the geometry straight to the SVG, once per frame while it moves. */
  const apply = useCallback(() => {
    const { ring: s, sat, offset } = geo.current;
    const fade = Math.min(1, Math.max(0, (s - 1) / 1.2));
    for (const el of [orbitRef.current, hitRef.current]) {
      el?.setAttribute("rx", (RING.rx * s).toFixed(2));
      el?.setAttribute("ry", (RING.ry * s).toFixed(2));
    }
    if (orbitRef.current) orbitRef.current.style.opacity = (0.3 * fade).toFixed(3);
    const dots = dotsRef.current;
    if (dots) {
      dots.style.opacity = fade.toFixed(3);
      Array.from(dots.children).forEach((dot, k) => {
        const p = ringXY(angleAt((k - offset) / n), s);
        dot.setAttribute("cx", p.x.toFixed(2));
        dot.setAttribute("cy", p.y.toFixed(2));
      });
    }
    const p = ringXY(BERTH, sat);
    satRef.current?.setAttribute("transform", `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)})`);
  }, [n]);

  // Arrival: lock-on, the ring widens into the orbit, the satellite leaves its berth.
  useLayoutEffect(() => {
    const g = geo.current;
    const settled = introPlayed || prefersReducedMotion();
    g.ring = settled ? ORBIT : 1;
    g.sat = settled && match ? ORBIT : 1;
    g.offset = 0;
    apply();
    const ctx = gsap.context(() => {});
    ctxRef.current = ctx;
    let skip: (() => void) | null = null;
    if (!settled) {
      ctx.add(() => {
        const tl = gsap.timeline({
          onComplete: () => {
            introPlayed = true;
          },
        });
        // The prologue's own lock-on (Landing.tsx), on the whole scene.
        tl.from(
          sceneRef.current,
          { opacity: 0, scale: 1.8, rotate: -40, duration: DUR.hero, ease: EASE.out },
          0.1,
        );
        tl.to(g, { ring: ORBIT, duration: DUR.hero, ease: EASE.inOut, onUpdate: apply }, 0.55);
        if (match) {
          tl.to(g, { sat: ORBIT, duration: DUR.reveal, ease: EASE.inOut, onUpdate: apply }, 1.2);
        }
        introRef.current = tl;
      });
      // Any input first lands the intro, so nothing waits on it.
      skip = () => {
        const tl = introRef.current;
        if (tl && tl.progress() < 1) tl.progress(1);
      };
      window.addEventListener("pointerdown", skip, true);
      window.addEventListener("keydown", skip, true);
    }
    return () => {
      if (skip) {
        window.removeEventListener("pointerdown", skip, true);
        window.removeEventListener("keydown", skip, true);
      }
      ctx.revert();
      ctxRef.current = null;
      introRef.current = null;
      stepRef.current = null;
    };
  }, [apply, match]);

  useEffect(() => {
    mountedRef.current = true;
    // Arrive at the top: a link followed from lower down a page keeps its scroll.
    if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: "instant" });
    titleRef.current?.focus({ preventScroll: true });
    return () => {
      mountedRef.current = false;
      window.clearTimeout(statusTimer.current);
    };
  }, []);

  // Fetch the orbit once the page is idle, so Return never waits.
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1200));
    const handle = idle(() => {
      loadHome().catch(() => {});
    });
    return () => {
      if (window.cancelIdleCallback && typeof handle === "number")
        window.cancelIdleCallback(handle);
    };
  }, []);

  const finishIntro = () => {
    const tl = introRef.current;
    if (tl && tl.progress() < 1) tl.progress(1);
  };

  /** The shortest signed turn (in slots) that brings system k under the satellite. */
  const turnTo = (k: number) => {
    const d = (((k - targetRef.current) % n) + n) % n;
    return d > n / 2 ? d - n : d;
  };

  /** Select a system (or the berth, null) and turn the ring by `delta` slots. */
  const moveTo = (next: number | null, delta: number) => {
    if (launchingRef.current) return;
    finishIntro();
    selRef.current = next;
    setSel(next);
    targetRef.current += delta;
    const g = geo.current;
    const sat = next === null ? 1 : ORBIT;
    const duration = Math.abs(delta) > 1 ? DUR.reveal : DUR.ui;
    stepRef.current?.kill();
    if (reducedMotion) {
      g.offset = targetRef.current;
      g.sat = sat;
      apply();
    } else {
      ctxRef.current?.add(() => {
        stepRef.current = gsap.to(g, {
          offset: targetRef.current,
          sat,
          duration,
          ease: EASE.inOut,
          onUpdate: apply,
        });
      });
    }
    const said =
      next === null
        ? `The orbit, all ${n} systems.`
        : `${ring[next].name}, ${next + 1} of ${n}. ${ring[next].liveUrl ? "Live build available." : "Source only."}`;
    // Announced once the ring settles, not on every step of a rapid run.
    window.clearTimeout(statusTimer.current);
    statusTimer.current = window.setTimeout(
      () => setStatus(said),
      (reducedMotion ? 0 : duration * 1000) + 400,
    );
  };

  /** The cycle runs berth, 1 to n, berth. */
  const step = (dir: 1 | -1) => {
    const cur = selRef.current;
    if (cur === null) {
      const k = dir > 0 ? 0 : n - 1;
      moveTo(k, turnTo(k));
    } else if (dir > 0 && cur === n - 1) moveTo(null, 1);
    else if (dir < 0 && cur === 0) moveTo(null, 0);
    else moveTo(cur + dir, dir);
  };

  const goTo = (k: number) => {
    if (selRef.current !== k) moveTo(k, turnTo(k));
  };

  const onStepperKey = (e: React.KeyboardEvent) => {
    // Alt or Cmd with an arrow is the browser's Back or Forward.
    if (e.altKey || e.metaKey || e.ctrlKey) return;
    if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "Home") goTo(0);
    else if (e.key === "End") goTo(n - 1);
    else return;
    e.preventDefault();
  };

  // A pointer on the orbit turns the nearest system under the satellite.
  const onRingClick = (e: React.MouseEvent<SVGEllipseElement>) => {
    const ctm = (e.currentTarget.parentNode as SVGGElement | null)?.getScreenCTM();
    if (!ctm) return;
    const at = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    const { ring: s, offset } = geo.current;
    let best = 0;
    let bestDistance = Infinity;
    for (let k = 0; k < n; k++) {
      const p = ringXY(angleAt((k - offset) / n), s);
      const distance = (p.x - at.x) ** 2 + (p.y - at.y) ** 2;
      if (distance < bestDistance) {
        bestDistance = distance;
        best = k;
      }
    }
    goTo(best);
  };

  // Touch: a sideways swipe on the scene turns the ring (left is next).
  const onScenePointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "touch")
      swipeRef.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
  };
  const onScenePointerUp = (e: React.PointerEvent) => {
    const start = swipeRef.current;
    swipeRef.current = null;
    if (!start || start.id !== e.pointerId) return;
    const dx = e.clientX - start.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - start.y)) step(dx < 0 ? 1 : -1);
  };

  const enterHome = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    void navigate("/home");
  }, [navigate]);

  // Return to orbit: the orbit folds back into the mark, the mark takes the
  // cover's first pose at the centre, and the Launch cover carries it home.
  const onReturn = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Modified and middle clicks open Home the ordinary way.
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (launchingRef.current) return;
    finishIntro();
    stepRef.current?.progress(1);
    launchingRef.current = true;
    const r = sceneRef.current?.getBoundingClientRect();
    // A tap already rippled where it landed (Layout); a key splashes from the mark.
    if (e.detail === 0 && r) splashUnlessPressed(r.left + r.width / 2, r.top + r.height / 2, 1.2);
    // Fold only once Home's code is here, so the cover never lifts onto a folded,
    // inert page while a slow connection is still fetching it.
    void loadHome()
      .catch(() => {})
      .then(() => {
        if (mountedRef.current) leave();
      });
  };

  const leave = () => {
    const scene = sceneRef.current;
    const r = scene?.getBoundingClientRect();
    if (reducedMotion || !scene || !r) {
      // The prologue's short crossfade instead of the cover.
      const fade = sectionRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 180,
        easing: "linear",
        fill: "forwards",
      });
      const go = () => {
        if (mountedRef.current) enterHome();
      };
      if (fade) fade.onfinish = go;
      else go();
      return;
    }
    const ctx = ctxRef.current;
    if (!ctx) {
      enterHome();
      return;
    }
    const centre = coverCentre();
    const markWidth = r.width * (120 / SCENE_W);
    ctx.add(() => {
      gsap
        .timeline({
          onComplete: () => {
            // The cover's mark appears in this exact pose as the page's hides,
            // in one frame, so the object never dips or doubles.
            gsap.set(scene, { autoAlpha: 0 });
            void launchCover(centre, { markVisible: true }).then(() => {
              if (mountedRef.current) enterHome();
            });
          },
        })
        .to(
          scene,
          {
            x: centre.x - (r.left + r.width / 2),
            y: centre.y - (r.top + r.height / 2),
            scale: COVER_MARK_START / markWidth,
            rotate: -30,
            duration: DUR.reveal,
            ease: EASE.inOut,
          },
          0,
        )
        .to(
          geo.current,
          { ring: 1, sat: 1, duration: DUR.reveal, ease: EASE.inOut, onUpdate: apply },
          0,
        );
    });
  };

  const selected = sel === null ? null : ring[sel];
  const opensNewTab = (name: string) => (
    <span className="sr-only"> for {name} (opens in a new tab)</span>
  );

  return (
    <section ref={sectionRef} className="not-found" aria-labelledby="not-found-title">
      <meta name="robots" content="noindex" />

      <div className="not-found__words">
        <p className="chapter-kicker not-found__kicker">ZYNZTEHR // NOT FOUND</p>
        <h1
          id="not-found-title"
          ref={titleRef}
          tabIndex={-1}
          className="font-display not-found__title"
        >
          Nothing is in orbit at this address
        </h1>
        <p className="not-found__line">
          {match
            ? `The closest match is ${match.project.name}. Turn the ring for the next one, or return to the orbit.`
            : `No system has a name close to that. Turn the ring to browse all ${n}, or return to the orbit.`}
        </p>
        <div className="not-found__actions">
          <PixelButton as="a" href="/#/home" variant="primary" size="lg" onClick={onReturn}>
            <span>Return to orbit</span>
          </PixelButton>
        </div>
      </div>

      <div className="not-found__orbit">
        <div
          ref={sceneRef}
          className="not-found__scene"
          onPointerDown={onScenePointerDown}
          onPointerUp={onScenePointerUp}
          onPointerCancel={() => {
            swipeRef.current = null;
          }}
        >
          <svg className="nf-scene" viewBox="-111 -52 342 224" aria-hidden="true" focusable="false">
            <g transform={TILT}>
              <ellipse ref={orbitRef} className="nf-orbit" cx={RING.cx} cy={RING.cy} />
              <g ref={dotsRef} className="nf-dots">
                {ring.map((p) => (
                  <circle key={p.id} r={2} />
                ))}
              </g>
            </g>
            <MarkArt variant="full" />
            <g transform={TILT}>
              {/* The traveller: the mark's satellite, with the same navy halo. */}
              <g ref={satRef}>
                <circle className="nf-sat-halo" r={7.2} />
                <circle className="nf-sat" r={4.6} />
              </g>
              <ellipse
                ref={hitRef}
                className="nf-hit"
                cx={RING.cx}
                cy={RING.cy}
                onClick={onRingClick}
              />
            </g>
          </svg>
        </div>

        <div
          className="not-found__stepper"
          role="group"
          aria-label="Systems on the ring"
          onKeyDown={onStepperKey}
        >
          <PixelButton
            variant="secondary"
            size="icon"
            onClick={() => step(-1)}
            aria-label="Previous system"
            title="Previous system"
          >
            <ChevronLeft
              size={18}
              className="pixel-btn__chevron pixel-btn__chevron--prev"
              aria-hidden="true"
            />
          </PixelButton>
          <span className="font-telemetry not-found__counter">
            {sel === null ? "ORBIT" : `${sel + 1} / ${n}`}
          </span>
          <PixelButton
            variant="secondary"
            size="icon"
            onClick={() => step(1)}
            aria-label="Next system"
            title="Next system"
          >
            <ChevronRight
              size={18}
              className="pixel-btn__chevron pixel-btn__chevron--next"
              aria-hidden="true"
            />
          </PixelButton>
        </div>

        <div className="not-found__readout">
          {selected ? (
            <>
              <h2 className="font-display not-found__name">{selected.name}</h2>
              <p className="font-telemetry not-found__meta">
                {selected.liveUrl ? "LIVE" : "SOURCE ONLY"} · {selected.language.toUpperCase()} ·
                UPDATED {formatProjectDate(selected.updatedAt).toUpperCase()}
              </p>
              <div className="not-found__links">
                {selected.liveUrl ? (
                  <PixelButton
                    as="a"
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="md"
                  >
                    <span>Open live build</span>
                    <ExternalLink size={16} className="pixel-btn__arrow" aria-hidden="true" />
                    {opensNewTab(selected.name)}
                  </PixelButton>
                ) : null}
                <PixelButton
                  as="a"
                  href={selected.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="md"
                >
                  <GithubIcon size={16} />
                  <span>View source</span>
                  {opensNewTab(selected.name)}
                </PixelButton>
              </div>
            </>
          ) : (
            <>
              <h2 className="font-display not-found__name">The orbit</h2>
              <p className="font-telemetry not-found__meta">
                {n} SYSTEMS · {LIVE_COUNT} RUNNING LIVE
              </p>
            </>
          )}
        </div>
        <p className="sr-only" role="status">
          {status}
        </p>
      </div>

      <div className="font-telemetry not-found__telemetry">
        <p>
          <span className="not-found__key">REQUESTED</span> {shownPath(pathname)}
        </p>
        <p>
          {match ? (
            <>
              <span className="not-found__key">CLOSEST</span> {match.project.id} · BY{" "}
              {match.by === "topic" ? "TOPIC" : "NAME"}
            </>
          ) : (
            "NO CLOSE MATCH"
          )}
        </p>
      </div>
    </section>
  );
};

/** Each dead address starts fresh; the intro still plays once per session. */
const NotFound: React.FC = () => {
  const { pathname } = useLocation();
  return <CourseCorrection key={pathname} pathname={pathname} />;
};

export default NotFound;
