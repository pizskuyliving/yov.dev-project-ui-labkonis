import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { gsap, reducedMotion } from './gsap-setup';

let queued = false;
const pending = new Set();

/**
 * Starting state for each reveal variant. GSAP writes these inline so nothing
 * flashes before the trigger fires.
 */
const initialVars = (variant) => {
    switch (variant) {
        case 'down':
            return { y: -34 };
        case 'left':
            return { x: 38 };
        case 'right':
            return { x: -38 };
        case 'scale':
            return { scale: 0.94 };
        case 'fade':
            return {};
        case 'blur':
            return { y: 22, filter: 'blur(8px)' };
        case 'rule':
            return { scaleX: 0, transformOrigin: 'left center' };
        case 'up':
        default:
            return { y: 34 };
    }
};

const show = (target) => ({
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    scaleX: 1,
    filter: 'blur(0px)',
    delay: (index, element) => Number(element?.dataset.revealDelay || 0) / 1000,
    duration: 0.75,
    ease: 'power3.out',
    overwrite: true,
});

const flash = (elements) => elements.forEach((el) => el.classList.add('is-visible'));

/**
 * Collect the elements mounted in the current tick and build one batched
 * ScrollTrigger set for them. Re-runs for every Inertia page swap, so each
 * page gets fresh triggers tied to its own elements.
 */
const scheduleBatch = () => {
    if (queued) return;
    queued = true;

    queueMicrotask(() => {
        queued = false;

        const elements = [...pending];
        pending.clear();
        if (!elements.length) return;

        const triggers = ScrollTrigger.batch(elements, {
            start: 'top 88%',
            interval: 0.12,
            batchMax: 6,
            onEnter: (batch) => gsap.to(batch, { ...show(), stagger: 0.08, onStart: () => flash(batch) }),
            onEnterBack: (batch) =>
                gsap.to(batch, { ...show(), duration: 0.6, ease: 'power2.out', stagger: 0.06, onStart: () => flash(batch) }),
        });

        elements.forEach((el, index) => {
            el.__revealTriggers = triggers[index] ? [triggers[index]] : [];
        });

        ScrollTrigger.refresh();
    });
};

/**
 * v-reveal — GSAP + ScrollTrigger entrance animation.
 * Usage: v-reveal or v-reveal="{ variant: 'blur', delay: 120 }"
 */
export const vReveal = {
    mounted(el, binding) {
        const value = binding.value || {};
        const variant = value.variant || el.getAttribute('data-reveal') || 'up';

        el.setAttribute('data-reveal', variant);

        if (value.delay) el.dataset.revealDelay = String(value.delay);

        if (reducedMotion()) {
            gsap.set(el, { clearProps: 'all' });
            el.classList.add('is-visible');
            return;
        }

        gsap.set(el, initialVars(variant));
        pending.add(el);
        scheduleBatch();
    },

    unmounted(el) {
        pending.delete(el);
        el.__revealTriggers?.forEach((trigger) => trigger.kill());
        delete el.__revealTriggers;
        gsap.killTweensOf(el);
    },
};
