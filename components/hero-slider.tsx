"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { heroSlides } from "@/lib/photos";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const INTERVAL = 7000;

export function HeroSlider() {
  const reduce = useReducedMotion();
  const [index, setIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  // Automatické přepínání se zastaví při hoveru, focusu a při prefers-reduced-motion.
  const auto = !reduce && !paused;

  React.useEffect(() => {
    if (!auto) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % heroSlides.length),
      INTERVAL
    );
    return () => window.clearInterval(id);
  }, [auto, index]);

  const go = (dir: 1 | -1) =>
    setIndex((i) => (i + dir + heroSlides.length) % heroSlides.length);

  // Na telefonu se popisky nevejdou, pás se posune na aktivní.
  // Jen vodorovně uvnitř pásu, stránka se neposune.
  const captionsRef = React.useRef<HTMLUListElement>(null);

  React.useEffect(() => {
    const list = captionsRef.current;
    const item = list?.children[index] as HTMLElement | undefined;
    if (!list || !item) return;
    list.scrollTo({
      left: item.offsetLeft,
      behavior: reduce ? "auto" : "smooth",
    });
  }, [index, reduce]);

  // Stahují se jen snímky, které uživatel viděl, plus jeden dopředu.
  // Bez toho si první obrazovka vezme všech pět fotografií naráz.
  const [loaded, setLoaded] = React.useState<number[]>([0, 1]);

  React.useEffect(() => {
    const next = (index + 1) % heroSlides.length;
    setLoaded((prev) =>
      prev.includes(index) && prev.includes(next)
        ? prev
        : Array.from(new Set([...prev, index, next]))
    );
  }, [index]);

  return (
    <section
      // Hero sahá až pod hlavičku, aby první obrazovka byla jedno barevné pole.
      className="on-dark relative isolate -mt-16 overflow-hidden bg-ink"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="relative h-[calc(min(82vh,700px)+4rem)] min-h-[544px] w-full">
        {heroSlides.map((slide, i) => (
          <div
            key={slide.file}
            aria-hidden={i !== index}
            className={cn(
              "absolute inset-0 transition-opacity duration-700 ease-out",
              i === index ? "opacity-100" : "opacity-0"
            )}
          >
            {loaded.includes(i) ? (
              <Image
                src={`/foto/${slide.file}.jpg`}
                alt={i === index ? slide.alt : ""}
                fill
                priority={i === 0}
                fetchPriority={i === 0 ? "high" : "low"}
                sizes="100vw"
                className="object-cover"
              />
            ) : null}
          </div>
        ))}

        {/*
          Zástin jen tam, kde je text: vlevo pod nadpisem, nahoře pod hlavičkou
          a dole pod ovládáním. Pravá část fotografie zůstává čistá.
          Na telefonu text zabírá celou šířku, proto je zástin rovnoměrnější.
        */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(19_26_32/0.55)_0%,rgb(19_26_32/0.62)_45%,rgb(19_26_32/0.82)_100%)] sm:bg-[linear-gradient(100deg,rgb(19_26_32/0.82)_0%,rgb(19_26_32/0.6)_38%,rgb(19_26_32/0.12)_72%,rgb(19_26_32/0)_100%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-ink/60 to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink/75 to-transparent"
        />

        <div className="relative flex h-full flex-col justify-between">
          <div className="shell flex flex-1 items-center pt-24">
            <div>
              <h1 className="rise max-w-[22ch] text-[2.1rem] font-semibold leading-[1.06] tracking-[-0.025em] text-white sm:text-[2.9rem] lg:text-[3.5rem]">
                Elektroinstalace, hromosvody a revize
              </h1>
              <p
                className="rise mt-5 max-w-[46ch] text-[15.5px] leading-[1.7] text-white/80 sm:text-[17px]"
                style={{ "--i": 1 } as React.CSSProperties}
              >
                Od roku 1995 ve Středočeském kraji a&nbsp;v&nbsp;Praze. Revize
                provádíme na osvědčení Technické inspekce ČR.
              </p>
              <div
                className="rise mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"
                style={{ "--i": 2 } as React.CSSProperties}
              >
                <a
                  href={site.phoneHref}
                  className="press border border-white/30 bg-signal px-6 py-3.5 font-mono text-[17px] text-white hover:border-white/60 hover:bg-signal-hover"
                >
                  {site.phone}
                </a>
                <Link
                  href="/nabidka-sluzeb"
                  className="text-[14.5px] text-white underline decoration-white/50 underline-offset-4 transition-colors hover:decoration-signal"
                >
                  Nabídka služeb
                </Link>
              </div>
            </div>
          </div>

          {/* Ovládání. Uživatel přepne šipkami, kliknutím na popisek nebo klávesami. */}
          <div
            className="shell pb-6"
            role="group"
            aria-label="Volba fotografie"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                go(1);
              }
              if (e.key === "ArrowLeft") {
                e.preventDefault();
                go(-1);
              }
            }}
          >
            <div className="flex items-end gap-5">
              <div className="flex shrink-0 items-center gap-2">
                <ArrowButton
                  label="Předchozí fotografie"
                  glyph="←"
                  onClick={() => go(-1)}
                />
                <ArrowButton
                  label="Další fotografie"
                  glyph="→"
                  onClick={() => go(1)}
                />
                <span className="ml-1 font-mono text-[12px] text-white/70">
                  {index + 1}/{heroSlides.length}
                </span>
              </div>

              <ul
                ref={captionsRef}
                className="relative -mx-1 flex min-w-0 snap-x max-sm:pr-[50%] max-sm:[mask-image:linear-gradient(to_right,#000_80%,transparent)] gap-x-6 overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {heroSlides.map((slide, i) => (
                  <li key={slide.file} className="shrink-0 snap-start">
                    <button
                      type="button"
                      onClick={() => setIndex(i)}
                      aria-current={i === index}
                      className="group relative block pb-2.5 pt-3 text-left sm:pt-1"
                    >
                      <span
                        className={cn(
                          "block text-[12.5px] transition-colors",
                          i === index
                            ? "text-white"
                            : "text-white/70 group-hover:text-white"
                        )}
                      >
                        {slide.caption}
                        {slide.place ? (
                          <span className="hidden sm:inline">, {slide.place}</span>
                        ) : null}
                      </span>
                      <span className="absolute inset-x-0 bottom-0 h-[2px] bg-white/25" />
                      {i === index ? (
                        <motion.span
                          key={auto ? `run-${index}` : `still-${index}`}
                          className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-signal"
                          initial={{ scaleX: auto ? 0 : 1 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: auto ? INTERVAL / 1000 : 0.3,
                            ease: "linear",
                          }}
                        />
                      ) : null}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ArrowButton({
  label,
  glyph,
  onClick,
}: {
  label: string;
  glyph: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="press flex h-11 w-11 items-center justify-center border border-white/45 text-[15px] text-white hover:border-white hover:bg-white/10 sm:h-9 sm:w-9"
    >
      <span aria-hidden>{glyph}</span>
    </button>
  );
}
