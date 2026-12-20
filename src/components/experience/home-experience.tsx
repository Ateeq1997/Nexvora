"use client";

import * as React from "react";
import Link from "next/link";

import type { Scene } from "@/data/home-scenes";
import { siteConfig } from "@/data/site";
import { chime, setSoundEnabled, soundEnabled, soundServerSnapshot, startSound, subscribeSound } from "@/lib/ambient-sound";
import { openChat } from "@/lib/chat-events";
import {
  OPEN_APPLY_EVENT,
  openApply,
  registerControls,
  setExperience,
} from "@/lib/experience-store";
import { pushField } from "@/lib/field-store";
import { cn } from "@/lib/utils";

import { BrandMark } from "./brand-mark";
import { SoundBars } from "./sound-bars";

const INTRO_KEY = "maxnet-intro-seen";

function Headline({ scene, as: Tag = "h2" }: { scene: Scene; as?: "h1" | "h2" }) {
  const plain = scene.title.split(" ");
  const accent = scene.accent ? scene.accent.split(" ") : [];
  return (
    <Tag className={cn("xp-title", scene.display && "xp-title-display")}>
      {plain.map((word, i) => (
        <React.Fragment key={`p${i}`}>
          <span className="xp-word" style={{ "--i": i } as React.CSSProperties}>
            {word}
          </span>{" "}
        </React.Fragment>
      ))}
      {accent.map((word, i) => (
        <React.Fragment key={`a${i}`}>
          <span className="xp-word xp-accent" style={{ "--i": plain.length + i } as React.CSSProperties}>
            {word}
          </span>{" "}
        </React.Fragment>
      ))}
    </Tag>
  );
}

/** Button label whose letters ripple in one after another. */
function CharLabel({ text }: { text: string }) {
  return (
    <span className="xp-chars" aria-label={text}>
      {Array.from(text).map((char, i) => (
        <span key={i} aria-hidden="true" style={{ "--c": i } as React.CSSProperties}>
          {char === " " ? " " : char}
        </span>
      ))}
    </span>
  );
}

function SceneAction({ scene, onPause }: { scene: Scene; onPause: () => void }) {
  const action = scene.action;
  if (!action) return null;
  if (action.kind === "link") {
    return (
      <Link href={action.href} className="xp-link xp-late">
        {action.label} <span aria-hidden="true">↗</span>
      </Link>
    );
  }
  const onClick = () => {
    onPause();
    if (action.kind === "apply") openApply();
    else openChat(action.message);
  };
  return (
    <button type="button" onClick={onClick} className="btn-glow xp-late">
      <CharLabel text={action.label} />
      <span aria-hidden="true">→</span>
    </button>
  );
}

type SceneViewProps = {
  scene: Scene;
  index: number;
  active: boolean;
  anchorRef: (el: HTMLDivElement | null) => void;
  onPause: () => void;
  onReplay: () => void;
};

function SceneView({ scene, index, active, anchorRef, onPause, onReplay }: SceneViewProps) {
  const words = scene.title.split(" ").length + (scene.accent?.split(" ").length ?? 0);
  return (
    <section
      aria-roledescription="slide"
      aria-label={`${index + 1}: ${scene.kicker}`}
      aria-hidden={!active}
      inert={!active}
      className={cn("xp-scene", `xp-${scene.layout}`, active && "is-active")}
      style={{ "--words": words } as React.CSSProperties}
    >
      <div ref={anchorRef} className="xp-art" aria-hidden="true" />
      <div className="xp-copy">
        <p className="xp-kicker label-mono">{scene.kicker}</p>
        <Headline scene={scene} />
        {scene.body ? <p className="xp-body xp-late">{scene.body}</p> : null}

        {scene.ladder ? (
          <ol className="xp-ladder xp-late">
            {scene.ladder.map((step, i) => (
              <li key={step.title} style={{ "--s": i } as React.CSSProperties}>
                <Link href={step.href} className="xp-step" data-highlight={i === scene.ladder!.length - 1 || undefined}>
                  <span className="label-mono xp-step-index">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex min-w-0 flex-col">
                    <span className="xp-step-title">{step.title}</span>
                    <span className="xp-step-text">{step.text}</span>
                  </span>
                  <span aria-hidden="true" className="xp-step-arrow">→</span>
                </Link>
              </li>
            ))}
          </ol>
        ) : null}

        {scene.note ? <p className="xp-note label-mono xp-late">{scene.note}</p> : null}

        {scene.action || scene.finale ? (
          <div className="xp-actions">
            <SceneAction scene={scene} onPause={onPause} />
            {scene.finale ? (
              <button type="button" onClick={onReplay} className="xp-replay label-mono xp-late">
                Replay
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function Intro({ leaving, origin, onBegin, onSkip }: {
  leaving: boolean;
  origin: { x: number; y: number };
  onBegin: (event: React.MouseEvent | React.KeyboardEvent) => void;
  onSkip: () => void;
}) {
  const sound = React.useSyncExternalStore(subscribeSound, soundEnabled, soundServerSnapshot);
  return (
    <div
      className={cn("xp-intro", leaving && "is-leaving")}
      style={{ "--ox": `${origin.x}px`, "--oy": `${origin.y}px` } as React.CSSProperties}
      onClick={onBegin}
      data-cursor="Begin"
    >
      <div className="xp-intro-center">
        <BrandMark className="xp-intro-logo" />
        <h1 className="xp-intro-title label-mono">
          {siteConfig.name}: Web, Ecommerce &amp; AI Studio
        </h1>
      </div>

      <div className="xp-intro-prompt">
        <button type="button" className="xp-begin label-mono" onClick={onBegin}>
          <span aria-hidden="true" className="xp-ink-dot" />
          <span className="hidden sm:inline">Click anywhere to begin</span>
          <span className="sm:hidden">Tap anywhere to begin</span>
        </button>
        <button
          type="button"
          className="xp-skip label-mono"
          onClick={(event) => {
            event.stopPropagation();
            onSkip();
          }}
        >
          Click here to skip
        </button>
      </div>

      <nav className="xp-intro-meta left-6 sm:left-14" aria-label="Legal">
        <Link href="/privacy-policy" onClick={(event) => event.stopPropagation()}>Privacy</Link>
        <Link href="/terms-of-service" onClick={(event) => event.stopPropagation()}>Terms</Link>
      </nav>
      <div className="xp-intro-meta right-6 sm:right-14">
        <button
          type="button"
          aria-pressed={sound}
          onClick={(event) => {
            event.stopPropagation();
            setSoundEnabled(!sound);
          }}
          className="inline-flex items-center gap-2"
        >
          <SoundBars on={sound} />
          Sound {sound ? "on" : "off"}
        </button>
      </div>
    </div>
  );
}

/**
 * The cinematic home page: an intro gate, then full-screen scenes that play
 * one after another (auto-advance, Space to pause, arrow keys / click to
 * move). Every scene's copy is server-rendered, so crawlers and visitors
 * without JavaScript still get the whole story.
 */
function HomeExperience({ scenes }: { scenes: Scene[] }) {
  const [phase, setPhase] = React.useState<"intro" | "film">("intro");
  const [leaving, setLeaving] = React.useState(false);
  const [origin, setOrigin] = React.useState({ x: 0, y: 0 });
  const [index, setIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const [cycle, setCycle] = React.useState(0);
  const anchors = React.useRef<(HTMLDivElement | null)[]>([]);

  const last = scenes.length - 1;
  const scene = scenes[index];

  const go = React.useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(last, next));
      setIndex(clamped);
      setCycle((value) => value + 1);
      chime();
    },
    [last]
  );
  const next = React.useCallback(() => go(index + 1), [go, index]);
  const prev = React.useCallback(() => go(index - 1), [go, index]);
  const togglePause = React.useCallback(() => setPaused((value) => !value), []);

  const enterFilm = React.useCallback((at: number) => {
    setIndex(at);
    setPhase("film");
    setLeaving(false);
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      // ignore
    }
  }, []);

  const begin = (event: React.MouseEvent | React.KeyboardEvent) => {
    event.stopPropagation();
    if (leaving) return;
    startSound();
    const fromPointer = "clientX" in event && event.detail > 0;
    const rect = fromPointer
      ? { x: event.clientX, y: event.clientY }
      : { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    setOrigin(rect);
    setLeaving(true);
    setIndex(0);
    setCycle((value) => value + 1);
    window.setTimeout(() => enterFilm(0), 1050);
  };
  const skipIntro = () => {
    startSound();
    setCycle((value) => value + 1);
    enterFilm(last);
  };

  // Lock page scroll while the stage is mounted.
  React.useEffect(() => {
    document.documentElement.classList.add("xp-lock");
    return () => document.documentElement.classList.remove("xp-lock");
  }, []);

  // Returning visitors in the same session skip straight to the scenes.
  React.useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(INTRO_KEY) === "1";
    } catch {
      seen = false;
    }
    if (seen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from sessionStorage
      enterFilm(0);
    }
  }, [enterFilm]);

  // Particle drawing for the active scene (also behind the intro, so the
  // shape is already formed when the curtain opens).
  React.useEffect(() => {
    const el = anchors.current[index];
    if (!el) return;
    return pushField({ shape: scenes[index].shape, el });
  }, [index, scenes, cycle]);

  // Share state with the header (Pause / Skip, hidden during the intro).
  React.useEffect(() => {
    setExperience({ phase: phase === "film" || leaving ? "film" : "intro", paused, finished: index === last });
  }, [phase, leaving, paused, index, last]);
  React.useEffect(() => {
    registerControls({ togglePause, skip: () => go(last) });
    return () => {
      registerControls(null);
      setExperience({ phase: "none", paused: false, finished: false });
    };
  }, [togglePause, go, last]);

  // Pause while the Apply panel is open.
  React.useEffect(() => {
    const onApply = () => setPaused(true);
    window.addEventListener(OPEN_APPLY_EVENT, onApply);
    return () => window.removeEventListener(OPEN_APPLY_EVENT, onApply);
  }, []);

  // Keyboard: Space pause, arrows back / next.
  React.useEffect(() => {
    if (phase !== "film") return;
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable], [role='dialog']")) return;
      if (document.body.dataset.modal === "open") return;
      if (event.key === " ") {
        event.preventDefault();
        togglePause();
      } else if (event.key === "ArrowRight") {
        next();
      } else if (event.key === "ArrowLeft") {
        prev();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, togglePause, next, prev]);

  const onStageClick = (event: React.MouseEvent) => {
    if (phase !== "film") return;
    if ((event.target as HTMLElement).closest("a, button, input, textarea, select")) return;
    if (index < last) next();
  };

  const duration = scene.duration ?? 7.5;
  const playing = phase === "film" && !paused && !scene.finale;

  return (
    <div className="xp-root">
      <noscript>
        <style>{`.xp-intro{display:none!important}.xp-root,.xp-stage{position:static!important;height:auto!important}.xp-scene{position:relative!important;opacity:1!important;visibility:visible!important;min-height:100svh}.xp-bar{display:none!important}html.xp-lock,html.xp-lock body{overflow:auto!important}`}</style>
      </noscript>

      <div
        className={cn("xp-stage", phase === "film" && "is-playing")}
        onClick={onStageClick}
        data-cursor={phase === "film" && index < last ? "Next" : undefined}
      >
        {scenes.map((item, i) => (
          <SceneView
            key={`${item.id}-${i === index ? cycle : "idle"}`}
            scene={item}
            index={i}
            active={i === index}
            anchorRef={(el) => {
              anchors.current[i] = el;
            }}
            onPause={() => setPaused(true)}
            onReplay={() => {
              setPaused(false);
              go(0);
            }}
          />
        ))}
      </div>

      {/* Bottom control bar. */}
      <div className={cn("xp-bar", phase === "film" && "is-visible")} aria-label="Scene controls">
        <div className="hidden items-center gap-3 lg:flex">
          <button type="button" onClick={togglePause} className="xp-key-group label-mono" aria-pressed={paused}>
            <kbd>Space</kbd>
            {paused ? "Play" : "Pause"}
          </button>
          <span className="xp-key-group label-mono">
            <button type="button" onClick={prev} aria-label="Previous scene"><kbd>←</kbd></button>
            <button type="button" onClick={next} aria-label="Next scene"><kbd>→</kbd></button>
            Back / Next
          </span>
        </div>

        <ol className="xp-segments" aria-label={`Scene ${index + 1} of ${scenes.length}`}>
          {scenes.map((item, i) => (
            <li key={item.id}>
              <button type="button" onClick={() => go(i)} aria-label={`Go to scene ${i + 1}`} aria-current={i === index ? "step" : undefined}>
                <span
                  key={i === index ? `fill-${cycle}` : "fill"}
                  className={cn("xp-fill", i < index && "is-done", i === index && "is-current", i === index && item.finale && "is-done")}
                  style={
                    {
                      "--dur": `${duration}s`,
                      animationPlayState: playing ? "running" : "paused",
                    } as React.CSSProperties
                  }
                  onAnimationEnd={i === index && !item.finale ? next : undefined}
                />
              </button>
            </li>
          ))}
        </ol>

        <div className="hidden items-center gap-6 lg:flex">
          <span className="label-mono text-text-muted">© {new Date().getFullYear()} {siteConfig.name}</span>
          <Link href="/privacy-policy" className="label-mono xp-bar-link">Privacy</Link>
          <Link href="/terms-of-service" className="label-mono xp-bar-link">Terms</Link>
        </div>
      </div>

      {phase === "intro" ? (
        <Intro leaving={leaving} origin={origin} onBegin={begin} onSkip={skipIntro} />
      ) : null}
    </div>
  );
}

export { HomeExperience };
