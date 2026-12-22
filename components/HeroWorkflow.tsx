"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { HERO_EXAMPLES, TIMELINES, type HeroExample, type HeroLang } from "@/components/hero-demo/content";
import Scene from "@/components/hero-demo/scenes";
import { ArrowRightIcon } from "@/components/ui/icons";

const FLIGHT_MS = 620;

/**
 * Wartość wyjęta z dokumentu leci do pola w systemie: kopia tekstu startuje w miejscu [data-from]
 * i ląduje w [data-to]. Tylko transform/opacity, bez biblioteki.
 */
function launchFlights(stage: HTMLElement, layer: HTMLElement, keys: string[]) {
  const origin = layer.getBoundingClientRect();
  return keys.flatMap((key, i) => {
    const from = stage.querySelector<HTMLElement>(`[data-from="${key}"]`);
    const to = stage.querySelector<HTMLElement>(`[data-to="${key}"]`);
    if (!from || !to) return [];
    const a = from.getClientRects()[0] ?? from.getBoundingClientRect();
    const b = to.getBoundingClientRect();
    const chip = document.createElement("span");
    chip.className = "hd-chip";
    chip.textContent = to.textContent;
    const style = getComputedStyle(to);
    chip.style.fontFamily = style.fontFamily;
    chip.style.fontSize = style.fontSize;
    chip.style.fontWeight = "600";
    chip.style.lineHeight = `${b.height}px`;
    chip.style.left = `${b.left - origin.left}px`;
    chip.style.top = `${b.top - origin.top}px`;
    layer.appendChild(chip);
    const dx = a.left - b.left;
    const dy = a.top - b.top;
    const animation = chip.animate(
      [
        { transform: `translate(${dx}px, ${dy}px) scale(0.92)`, opacity: 0 },
        { transform: `translate(${dx}px, ${dy - 8}px) scale(1.06)`, opacity: 1, offset: 0.18 },
        { transform: `translate(${dx * 0.3}px, ${dy * 0.42}px) scale(1.06)`, opacity: 1, offset: 0.6 },
        { transform: "none", opacity: 1 },
      ],
      { duration: FLIGHT_MS, delay: i * 130, easing: "cubic-bezier(0.45, 0, 0.15, 1)", fill: "both" }
    );
    animation.onfinish = () => {
      chip.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: "forwards" }).onfinish = () => chip.remove();
    };
    return [chip];
  });
}

/**
 * Przykłady w hero: scena sama dochodzi do momentu, w którym potrzebny jest człowiek, i tam czeka na kliknięcie.
 * Pełna treść wszystkich zakładek jest w HTML; bez JS i przy ograniczonym ruchu widać od razu gotowy wynik.
 */
export default function HeroWorkflow({ lang = "pl" }: { lang?: HeroLang }) {
  const isPl = lang === "pl";
  const examples = HERO_EXAMPLES[lang];
  const [active, setActive] = useState(0);
  const [phase, setPhase] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [run, setRun] = useState(0);
  const [inView, setInView] = useState(false);
  const [instant, setInstant] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const example = examples[active];
  const timeline = TIMELINES[example.scene];
  const ready = timeline.steps.length;

  const play = useCallback(
    (index: number) => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setActive(index);
      setChoice(null);
      setInstant(reduced);
      setPhase(reduced ? TIMELINES[examples[index].scene].steps.length : 0);
      setRun((r) => r + 1);
    },
    [examples]
  );

  // Start dopiero, gdy scena jest na ekranie (na telefonie leży pod tekstem).
  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) play(0);
        setInView(true);
      },
      { threshold: 0.35 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [play]);

  useEffect(() => {
    if (!inView || phase >= ready) return;
    const timer = window.setTimeout(() => setPhase((p) => p + 1), timeline.steps[phase].ms);
    return () => window.clearTimeout(timer);
  }, [inView, phase, ready, run, timeline]);

  useEffect(() => {
    const keys = timeline.flights[phase];
    if (!keys || instant || !stageRef.current || !layerRef.current) return;
    const layer = layerRef.current;
    const panel = stageRef.current.querySelector<HTMLElement>(`[data-scene="${example.scene}"]`);
    if (panel) launchFlights(panel, layer, keys);
  }, [phase, run, timeline, instant, example.scene]);

  // Zmiana przykładu albo pominięcie: to, co było w locie, znika.
  useEffect(() => {
    layerRef.current?.replaceChildren();
  }, [run, instant]);

  const skip = () => {
    setInstant(true);
    setPhase(ready);
  };

  const goTo = (index: number) => {
    play(index);
    tabsRef.current[index]?.focus({ preventScroll: true });
  };

  // Strzałki w lewo/prawo przełączają zakładki (wzorzec ARIA Tabs).
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    goTo((index + (e.key === "ArrowRight" ? 1 : -1) + examples.length) % examples.length);
  };

  const title = isPl ? "Przykłady automatyzacji" : "Automation examples";
  const running = inView && phase < ready;

  const dock = (item: HeroExample, index: number) => {
    const isActive = index === active;
    const itemReady = TIMELINES[item.scene].steps.length;
    const p = isActive ? phase : 0;
    const waiting = p >= itemReady;
    const picked = isActive ? choice : null;
    const caption = waiting ? 4 : TIMELINES[item.scene].steps[p].caption;
    const nextIndex = (index + 1) % examples.length;
    return (
      <div className={`hd-dock${waiting && picked === null ? " is-waiting" : ""} flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:px-7`}>
        <ol className="grid min-h-[2.9rem] min-w-0 lg:max-xl:min-h-[5.5rem] flex-1 items-center text-[0.975rem] leading-snug" role="list">
          {item.captions.map((text, i) => (
            <li key={text} className={`hd-caption${caption === i ? " is-on" : ""} ${i === 2 ? "text-amber-300" : "text-ink-soft"}`}>
              {i > 0 && <span className="font-semibold text-ink">{isPl ? "System" : "The system"} </span>}
              {i > 0 ? text.charAt(0).toLowerCase() + text.slice(1) : text}
            </li>
          ))}
          <li className={`hd-caption hd-caption-final${waiting && picked === null ? " is-on" : ""} text-ink-soft`}>
            <span className="font-semibold text-ink">{item.human}</span> {item.humanText}
          </li>
          <li className={`hd-caption${picked !== null ? " is-on" : ""} text-ink`} role="status">
            {picked !== null ? item.actions[picked].result : ""}
          </li>
        </ol>
        <div className={`flex shrink-0 flex-wrap gap-2 sm:flex-col sm:flex-nowrap sm:justify-center ${item.actions.length > 1 ? "sm:min-h-[6rem]" : ""}`}>
          {picked === null ? (
            item.actions.map((action, i) => (
              <button
                key={action.label}
                type="button"
                disabled={!waiting}
                onClick={() => {
                  setInstant(false);
                  setChoice(i);
                }}
                className={`hd-action${i > 0 ? " hd-action-alt" : ""}`}
              >
                {action.label}
              </button>
            ))
          ) : (
            <button type="button" autoFocus onClick={() => goTo(nextIndex)} className="hd-action hd-action-alt sm:flex-none">
              {isPl ? "Dalej" : "Next"}: {examples[nextIndex].tab.toLowerCase()}
              <ArrowRightIcon size={16} />
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <figure className="relative mx-auto w-full max-w-lg lg:max-w-none" aria-labelledby="hero-example-title">
      <figcaption id="hero-example-title" className="sr-only">
        {title}
      </figcaption>
      <div role="tablist" aria-label={title} className="flex justify-between border-b border-ink/15 sm:justify-start sm:gap-6">
        {examples.map((item, index) => (
          <button
            key={item.id}
            ref={(el) => {
              tabsRef.current[index] = el;
            }}
            type="button"
            role="tab"
            id={`hero-tab-${item.id}`}
            aria-selected={active === index}
            aria-controls={`hero-panel-${item.id}`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => play(index)}
            onKeyDown={(e) => onKeyDown(e, index)}
            className={`relative py-3 text-[0.8125rem] font-medium transition-colors min-[400px]:text-[0.9375rem] ${active === index ? "text-ink" : "text-muted hover:text-ink"}`}
          >
            {item.tab}
            {/* Kreska pod zakładką jest jednocześnie paskiem postępu sceny. */}
            {active === index && (
              <span
                className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-primary"
                style={{
                  transform: `scaleX(${inView ? Math.min(1, (phase + 1) / ready) : 0})`,
                  transition: instant || phase >= ready ? "none" : `transform ${timeline.steps[phase].ms}ms linear`,
                }}
                aria-hidden="true"
              />
            )}
          </button>
        ))}
      </div>

      <div ref={stageRef} className="relative mt-7 grid grid-cols-[minmax(0,1fr)]" data-instant={instant || undefined}>
        {examples.map((item, index) => {
          const isActive = active === index;
          return (
            <div
              key={item.id}
              role="tabpanel"
              id={`hero-panel-${item.id}`}
              aria-labelledby={`hero-tab-${item.id}`}
              className={`flex flex-col [grid-area:1/1] ${isActive ? "" : "invisible"}`}
            >
              <div key={isActive ? run : "idle"} className="flex flex-1 flex-col rounded-2xl border border-ink/[0.12] bg-[#111714]">
                <div data-scene={item.scene} className="hd-scene flex flex-1 flex-col px-5 pb-6 sm:px-7 sm:pb-7">
                  <Scene id={item.scene} lang={lang} phase={isActive ? phase : 0} choice={isActive ? choice : null} />
                </div>
                {dock(item, index)}
              </div>
              <div className="mt-5 flex items-center justify-between gap-4">
                <Link href={item.href} className="btn-link text-[0.9375rem]" data-cta="hero_example" data-service={item.service}>
                  {item.link}
                  <ArrowRightIcon size={16} />
                </Link>
                <button type="button" onClick={running ? skip : () => play(index)} className="shrink-0 py-2 text-sm text-muted transition-colors hover:text-ink">
                  {running ? (isPl ? "Pomiń" : "Skip") : isPl ? "Odtwórz" : "Replay"}
                </button>
              </div>
            </div>
          );
        })}
        <div ref={layerRef} className="pointer-events-none absolute inset-0 z-20" aria-hidden="true" />
      </div>
    </figure>
  );
}
