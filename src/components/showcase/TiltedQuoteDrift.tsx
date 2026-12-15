import { useEffect, useRef } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type TiltedQuote = {
  quote: string;
  name: string;
  role?: string;
  imageSrc?: string;
  tone?: "solid" | "light";
};

export type TiltedQuoteDriftProps = {
  items: TiltedQuote[];
  tag?: string;
  title?: string;
  titleAccent?: string;
  ariaLabel?: string;
  className?: string;
};

const MIN_CARDS = 14;
const OVERLAP = 0.62;
const LERPS = [0.09, 0.1, 0.11];

const QuoteMark = ({ className }: { className: string }) => (
  <svg viewBox="0 0 24 20" aria-hidden className={className} fill="currentColor">
    <path d="M1 1h9v8.5C10 15 7.5 18.5 2.5 19.5L1.6 17c2.6-1 4-2.9 4.2-5.5H1Z M14 1h9v8.5c0 5.5-2.5 9-7.5 10L14.6 17c2.6-1 4-2.9 4.2-5.5H14Z" />
  </svg>
);

const tilt = (i: number) => (2 + ((i * 37) % 30) / 10) * (i % 2 === 0 ? -1 : 1);

export default function TiltedQuoteDrift({
  items = [],
  tag = "Zkušenosti",
  title = "Co o nás říkají",
  titleAccent = "naši spokojení návštěvníci",
  ariaLabel = "Hodnocení klientů",
  className,
}: TiltedQuoteDriftProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const cards: TiltedQuote[] = [];
  if (items.length) {
    while (cards.length < Math.max(MIN_CARDS, items.length)) {
      cards.push(items[cards.length % items.length]);
    }
  }

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const els = Array.from(track.children) as HTMLElement[];
    if (!els.length) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let step = 0;
    let cardW = 0;
    let total = 0;
    let mult = 2;
    let target = 0;
    const lerped = [0, 0, 0];
    let active = false;
    let dragging = false;
    let dragBase = 0;
    let downX = 0;
    let raf = 0;
    let last = performance.now();

    const render = () => {
      const lag = reduce ? 0 : (lerped[0] - target) * 0.03;
      const wobble = Math.sign(lag) * 10 * (1 - Math.exp(-Math.abs(lag) / 10));
      els.forEach((el, i) => {
        const raw = i * step - lerped[i % 3] + cardW;
        const x = (((raw % total) + total) % total) - cardW;
        el.style.transform = `translate3d(${x}px, 0, 0) rotate(${tilt(i) + wobble}deg)`;
      });
    };

    const measure = () => {
      cardW = els[0].offsetWidth;
      step = cardW * OVERLAP;
      total = step * els.length;
      mult = window.innerWidth < 650 ? 3.5 : 2;
      track.style.height = `${Math.max(...els.map((el) => el.offsetTop + el.offsetHeight))}px`;
      render();
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const ratio = Math.min((now - last) / (1000 / 60), 4);
      last = now;
      if (!active) return;
      if (!reduce && !dragging) target += 0.5 * ratio;
      LERPS.forEach((f, i) => {
        lerped[i] = reduce ? target : lerped[i] + (target - lerped[i]) * Math.min(f * ratio, 1);
      });
      render();
    };

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      dragging = true;
      downX = e.clientX;
      dragBase = target + e.clientX * mult;
    };
    const onMove = (e: PointerEvent) => {
      if (dragging) target = dragBase - e.clientX * mult;
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      if (Math.abs(e.clientX - downX) >= 10 && step) target = Math.round(target / step) * step;
    };
    const onWheel = (e: WheelEvent) => {
      if (active) target += (e.deltaY + e.deltaX) * 0.5;
    };

    const io = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
    });
    io.observe(section);
    const ro = new ResizeObserver(measure);
    ro.observe(section);
    measure();

    section.addEventListener("pointerdown", onDown);
    section.addEventListener("pointermove", onMove);
    section.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      section.removeEventListener("pointerdown", onDown);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [cards.length]);

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel}
      className={cn("relative w-full cursor-grab touch-pan-y select-none overflow-hidden py-[var(--section-space)] text-foreground active:cursor-grabbing", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-center gap-2 text-center">
        {tag && (
          <p className="text-[length:var(--text-small)] font-mono uppercase tracking-wider text-muted-foreground">
            {tag}
          </p>
        )}
        <h2 className="text-balance text-[length:var(--text-h1)] font-[family-name:var(--font-heading)] leading-[1.05] text-foreground">
          {title}
          {titleAccent && (
            <span className="block text-foreground/60 italic font-normal">{titleAccent}</span>
          )}
        </h2>
      </div>

      <div ref={trackRef} role="list" className="relative mt-[clamp(2.5rem,5vw,4.5rem)] w-full">
        {cards.map((item, i) => {
          const darkTone = i % 2 === 0;
          return (
            <figure
              key={i}
              role="listitem"
              aria-hidden={i >= items.length || undefined}
              className={cn(
                "absolute left-0 top-[1.5rem] flex border border-border/40 shadow-md w-[min(85vw,21rem)] origin-left flex-col items-center gap-5 rounded-[var(--radius-card)] px-7 pb-8 pt-9 text-center will-change-transform even:top-[11rem] lg:w-[24rem] lg:px-9 lg:pb-10 lg:pt-11 lg:even:top-[13rem]",
                darkTone
                  ? "bg-[var(--card)] text-[#fcfaf5]"
                  : "bg-[var(--secondary)] text-[var(--secondary-foreground)] border border-border/70"
              )}
            >
              <QuoteMark className="absolute right-5 top-4 h-4 w-auto opacity-30 lg:right-7 lg:top-6 lg:h-5" />
              <blockquote className="text-[length:var(--text-body)] leading-[1.45] font-sans">
                <p>"{item.quote}"</p>
              </blockquote>
              <figcaption className="flex items-center gap-3 pt-2">
                {item.imageSrc && (
                  <div className="relative size-10 shrink-0 overflow-hidden rounded-full border border-border/30">
                    <Media src={item.imageSrc} alt={item.name} loading="lazy" decoding="async" className="size-full object-cover" />
                  </div>
                )}
                <div className="flex flex-col text-left">
                  <p className="text-[length:var(--text-small)] font-semibold leading-tight font-sans">{item.name}</p>
                  {item.role && <p className="text-[0.8125rem] opacity-75 leading-tight font-sans">{item.role}</p>}
                </div>
              </figcaption>
              <QuoteMark className="absolute bottom-4 left-5 h-4 w-auto rotate-180 opacity-30 lg:bottom-6 lg:left-7 lg:h-5" />
            </figure>
          );
        })}
      </div>
    </section>
  );
}
