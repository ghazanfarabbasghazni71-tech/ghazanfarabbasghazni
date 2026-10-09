import { useEffect, useRef } from 'react';

/**
 * Site-wide motion layer.
 * - Scroll progress bar + shrinking sticky header (via data-scrolled on <html>)
 * - Subtle hero parallax (sets --py on .hero)
 * - Scroll-reveal for sections/cards/rows (adds .rv / .rv-in, auto-detects new content)
 * - Count-up for numeric stats like "290+"
 * Everything is skipped for visitors who prefer reduced motion.
 */
const REVEAL_SELECTOR = [
  '.intro-inner',
  '.section-heading',
  '.work-item',
  '.project-row',
  '.timeline-item',
  '.milestone-inner',
  '.two-col > *',
  '.contact-band > *',
  '.empty-archive',
  '.archive-tabs',
  '.page-content > h2',
  '.site-footer',
].join(',');

const COUNT_RE = /^(\d+)(\+?)$/;

function countUp(el: HTMLElement) {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix ?? '';
  const node = el.firstChild;
  if (!node || Number.isNaN(target)) return;
  const start = performance.now();
  const duration = 1500;
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    node.nodeValue = `${Math.round(target * eased)}${suffix}`;
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export function MotionLayer() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const root = document.documentElement;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = root.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      root.toggleAttribute('data-scrolled', y > 40);
      if (!reduce) {
        const hero = document.querySelector<HTMLElement>('.hero');
        if (hero && y < 1200) hero.style.setProperty('--py', String(Math.min(y * 0.08, 34)));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    let io: IntersectionObserver | undefined;
    let mo: MutationObserver | undefined;
    let scanFrame = 0;

    if (!reduce && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const el = entry.target as HTMLElement;
            io?.unobserve(el);
            el.classList.add('rv-in');
            el.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp);
            const delay = Number(el.style.getPropertyValue('--rv-delay').replace('ms', '')) || 0;
            // Hand the element back to its normal hover transitions once revealed.
            window.setTimeout(() => el.classList.remove('rv', 'rv-in'), 1100 + delay);
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
      );

      const scan = () => {
        scanFrame = 0;
        document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach((el) => {
          if (el.dataset.rv) return;
          if (el.parentElement?.closest(REVEAL_SELECTOR)) {
            el.dataset.rv = 'nested';
            return;
          }
          el.dataset.rv = '1';
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
            // Already on screen: don't hide it, just run any counters.
            el.querySelectorAll<HTMLElement>('h3').forEach((h) => {
              const m = COUNT_RE.exec(h.textContent ?? '');
              if (m) {
                h.dataset.count = m[1];
                h.dataset.suffix = m[2];
                countUp(h);
              }
            });
            return;
          }
          const siblings = el.parentElement
            ? Array.from(el.parentElement.children).filter((c) => c.matches(REVEAL_SELECTOR))
            : [el];
          el.style.setProperty('--rv-delay', `${(siblings.indexOf(el) % 4) * 100}ms`);
          el.querySelectorAll<HTMLElement>('h3').forEach((h) => {
            const m = COUNT_RE.exec(h.textContent ?? '');
            if (m && h.firstChild) {
              h.dataset.count = m[1];
              h.dataset.suffix = m[2];
              h.firstChild.nodeValue = `0${m[2]}`;
            }
          });
          el.classList.add('rv');
          io?.observe(el);
        });
      };
      const schedule = () => {
        if (!scanFrame) scanFrame = requestAnimationFrame(scan);
      };
      schedule();
      mo = new MutationObserver(schedule);
      mo.observe(document.body, { childList: true, subtree: true });
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
      if (scanFrame) cancelAnimationFrame(scanFrame);
      io?.disconnect();
      mo?.disconnect();
    };
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <div ref={bar} className="scroll-progress-bar" />
    </div>
  );
}

/** Drifting golden motes behind the hero text (deterministic, SSR-safe). */
export function HeroMotes() {
  return (
    <div className="hero-motes" aria-hidden="true">
      {Array.from({ length: 18 }, (_, i) => {
        const left = (i * 53 + 7) % 100;
        const size = 2 + ((i * 7) % 4);
        const dur = 11 + ((i * 5) % 9);
        const delay = -((i * 3.7) % dur);
        const dx = ((i % 2 ? 1 : -1) * (14 + ((i * 11) % 40)));
        return (
          <span
            key={i}
            className="mote"
            style={{
              left: `${left}%`,
              width: size,
              height: size,
              ['--d' as string]: `${dur}s`,
              ['--delay' as string]: `${delay}s`,
              ['--dx' as string]: `${dx}px`,
            }}
          />
        );
      })}
    </div>
  );
}
