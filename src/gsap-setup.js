import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getLenis } from './smooth-scroll';

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let tickerWired = false;

/**
 * Hand the scroll animation loop to GSAP's ticker (as recommended by Lenis)
 * so Lenis and ScrollTrigger always advance on the same frame, then keep
 * ScrollTrigger informed about Lenis-driven scroll changes.
 */
export function initGsapScroll() {
    const lenis = getLenis();

    if (lenis && !tickerWired) {
        lenis.on('scroll', ScrollTrigger.update);

        gsap.ticker.add((time) => {
            getLenis()?.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);

        tickerWired = true;
    }

    ScrollTrigger.refresh();
}

export function destroyGsapScroll() {
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
}

export { gsap, ScrollTrigger, reducedMotion };
