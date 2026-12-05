import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useLenisGsap(routeKey, reducedMotion) {
  useEffect(() => {
    let lenis = null;
    let tickerFn = null;
    let onLenisScroll = null;

    if (!reducedMotion) {
      lenis = new Lenis({
        duration: 0.8,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      onLenisScroll = () => ScrollTrigger.update();
      lenis.on('scroll', onLenisScroll);

      tickerFn = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    const handleAnchorClick = (e) => {
      const anchor = e.target.closest?.('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { offset: -68 });
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    };
    document.addEventListener('click', handleAnchorClick);

    const reveals = document.querySelectorAll('.reveal');
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const siblings = Array.from(entry.target.parentElement?.querySelectorAll('.reveal') || []);
          const idx = Math.max(0, siblings.indexOf(entry.target));
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, 70 * idx);
          revealObs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    reveals.forEach((el) => revealObs.observe(el));

    const stats = document.querySelectorAll('.stat-number[data-target]');
    const statObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          statObs.unobserve(entry.target);
          const el = entry.target;
          const target = parseInt(el.dataset.target, 10);
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min((now - start) / 1800, 1);
            el.textContent = String(Math.round((1 - Math.pow(1 - p, 3)) * target));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.5 }
    );
    stats.forEach((el) => statObs.observe(el));

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      revealObs.disconnect();
      statObs.disconnect();
      if (tickerFn) gsap.ticker.remove(tickerFn);
      if (lenis && onLenisScroll) lenis.off('scroll', onLenisScroll);
      lenis?.destroy();
    };
  }, [routeKey, reducedMotion]);
}
