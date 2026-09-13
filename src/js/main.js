import { FRAME_COUNT, EAGER_FRAMES, MAX_DPR } from './config.js';
import { preloadFrames } from './modules/preloader.js';
import { initParticleSystem } from './modules/particles.js';
import { drawImageCover, lerp, setupObserver } from './modules/scrollytelling.js';

const canvas = document.getElementById('hero-canvas');
const ctx = canvas.getContext('2d', { alpha: false });
const particleCanvas = document.getElementById('particle-canvas');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let frames = [];
let current = 0;
let target = 0;
let lastDrawn = -1;
let rafId = null;

const resizeCanvas = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
    canvas.width = Math.round(window.innerWidth * dpr);
    canvas.height = Math.round(window.innerHeight * dpr);
    lastDrawn = -1;
    render();
};

// Vẽ frame gần nhất đã tải xong (frame nền có thể chưa kịp về).
const render = () => {
    if (!frames.length) return;
    let index = Math.min(FRAME_COUNT - 1, Math.floor(current * FRAME_COUNT));
    while (index > 0 && !frames[index]) index--;
    if (index === lastDrawn || !frames[index]) return;
    lastDrawn = index;
    drawImageCover(ctx, frames[index], canvas.width, canvas.height);
};

const readScroll = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    target = maxScroll > 0 ? Math.max(0, Math.min(1, window.scrollY / maxScroll)) : 0;
};

const tick = () => {
    current = reduceMotion.matches ? target : lerp(current, target, 0.08);
    if (Math.abs(current - target) < 0.0005) current = target;
    render();
    // Dừng vòng lặp khi đã bắt kịp; sự kiện scroll sẽ đánh thức lại.
    rafId = current === target ? null : requestAnimationFrame(tick);
};

const wake = () => {
    if (rafId === null && !document.hidden) rafId = requestAnimationFrame(tick);
};

const hideLoader = (loader) => {
    loader.classList.add('is-hidden');
    setTimeout(() => loader.remove(), 1200);
};

const init = async () => {
    const loader = document.getElementById('loading-screen');
    const text = document.getElementById('loading-text');

    frames = await preloadFrames(FRAME_COUNT, EAGER_FRAMES, (p) => {
        text.textContent = `Đang lật trang sách... ${p}%`;
    });

    document.documentElement.classList.add('is-ready');
    resizeCanvas();
    readScroll();
    current = target;
    render();
    hideLoader(loader);
    setupObserver();

    const particles = initParticleSystem(particleCanvas);
    const syncParticles = () => {
        if (reduceMotion.matches || document.hidden) particles.stop();
        else particles.start();
    };
    syncParticles();

    window.addEventListener(
        'scroll',
        () => {
            readScroll();
            wake();
        },
        { passive: true }
    );
    window.addEventListener('resize', () => {
        resizeCanvas();
        particles.resize();
        readScroll();
    });
    document.addEventListener('visibilitychange', () => {
        syncParticles();
        wake();
    });
    reduceMotion.addEventListener('change', syncParticles);
};

init();
