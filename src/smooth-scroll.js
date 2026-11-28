import Lenis from 'lenis';

let lenis = null;
let frame = null;
let pengamatUkuran = null;

const reducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Boot momentum scrolling for the public site.
 * Touch devices keep native scrolling; only wheel input is smoothed.
 */
export function initSmoothScroll() {
    if (lenis || typeof window === 'undefined' || reducedMotion()) {
        return lenis;
    }

    lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 1,
        touchMultiplier: 1.6,
        // The animation loop is driven by GSAP's ticker (see gsap-setup.js) so
        // ScrollTrigger and Lenis share the exact same frame.
        autoRaf: false,
        // Note: `stopInertiaOnNavigate` is intentionally left off — it resets the
        // scroll whenever an anchor points at a different pathname (the landing
        // page is also served at /permohonan/tracking), which kills our
        // programmatic scroll. app.js resets the scroll after Inertia visits instead.
    });

    // Sinkronkan dimensi Lenis setiap kali tinggi konten berubah (gambar, animasi,
    // daftar yang dimuat belakangan). Tanpa ini, Lenis bisa "mengunci" scroll
    // karena batas gulir yang dihitung saat halaman belum lengkap.
    if (typeof ResizeObserver !== 'undefined') {
        pengamatUkuran = new ResizeObserver(() => lenis?.resize());
        pengamatUkuran.observe(document.documentElement);

        if (document.body) {
            pengamatUkuran.observe(document.body);
        }
    }

    window.addEventListener('resize', () => lenis?.resize());
    window.addEventListener('load', () => lenis?.resize(), { once: true });

    // Handy for debugging smooth-scroll behaviour from the console.
    window.lenis = lenis;

    return lenis;
}

export function destroySmoothScroll() {
    if (frame) cancelAnimationFrame(frame);
    frame = null;
    pengamatUkuran?.disconnect();
    pengamatUkuran = null;
    lenis?.destroy();
    lenis = null;
    window.lenis = null;
}

export function getLenis() {
    return lenis;
}

/**
 * Scroll to a CSS selector, element or offset — smoothed through Lenis
 * when available, with a native fallback otherwise.
 *
 * Anchor targets reserve their header clearance with `scroll-mt-*`, which
 * both Lenis and the native APIs honour, so no extra offset is applied here.
 */
export function scrollToTarget(target, options = {}) {
    const behavior = reducedMotion() ? 'auto' : 'smooth';

    if (lenis) {
        // Lenis boots before the page markup exists on a hard load, so its
        // cached scroll limit can be stale until the content is measured.
        lenis.resize();
        lenis.scrollTo(target, { offset: 0, duration: 1.1, ...options });
        return;
    }

    if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior });
        return;
    }

    const el = typeof target === 'string' ? document.querySelector(target) : target;
    if (el) {
        el.scrollIntoView({ behavior, block: 'start' });
    }
}

export function scrollToTop(immediate = true) {
    if (lenis) {
        lenis.scrollTo(0, { immediate });
        return;
    }
    window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
}
