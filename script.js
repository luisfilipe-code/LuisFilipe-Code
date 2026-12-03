'use strict';

function initializeHeroAnimation() {
    const canvas = document.querySelector('#field');
    const context = canvas?.getContext('2d');
    if (!context) return;

    const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
    const curveCount = 42;
    const pointsPerCurve = 160;
    let width = 0;
    let height = 0;
    let pointerPosition = 0;
    let smoothedPointer = 0;
    let animationFrame = null;
    let isVisible = true;

    function resizeCanvas() {
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        width = canvas.clientWidth;
        height = canvas.clientHeight;
        canvas.width = Math.round(width * pixelRatio);
        canvas.height = Math.round(height * pixelRatio);
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
        if (animationFrame === null) drawFrame(0);
    }

    function drawCurve(index, time, centerX, centerY, radius) {
        context.beginPath();
        for (let point = 0; point <= pointsPerCurve; point++) {
            const angle = point / pointsPerCurve * Math.PI * 2;
            const wave = 1 + 0.15 * Math.sin(angle * 3 + time + index * 0.075);
            const curveRadius = radius * (0.45 + 0.55 * index / curveCount) * wave;
            const x = centerX + Math.cos(angle + time * 0.4) * curveRadius;
            const y = centerY + Math.sin(angle) * curveRadius * 0.8
                + Math.sin(angle * 2 + index * 0.1 + time) * radius * 0.16;

            if (point === 0) context.moveTo(x, y);
            else context.lineTo(x, y);
        }
        context.strokeStyle = `rgba(${220 + index * 0.7}, ${100 + index * 2}, ${115 + index * 1.8}, ${0.10 + index * 0.008})`;
        context.stroke();
    }

    function drawFrame(timestamp) {
        context.clearRect(0, 0, width, height);
        smoothedPointer += (pointerPosition - smoothedPointer) * 0.035;
        const time = motionPreference.matches ? 0 : timestamp * 0.00022;
        const centerX = width * 0.78 + smoothedPointer * 45;
        const centerY = height * 0.47;
        const radius = Math.min(width * 0.43, height * 0.49);
        context.lineWidth = 1;
        for (let index = 0; index < curveCount; index++) {
            drawCurve(index, time, centerX, centerY, radius);
        }
    }

    function animate(timestamp) {
        drawFrame(timestamp);
        animationFrame = requestAnimationFrame(animate);
    }

    // Run only while the hero is visible and motion is permitted.
    function syncAnimation() {
        if (animationFrame !== null) cancelAnimationFrame(animationFrame);
        animationFrame = null;
        if (isVisible && !document.hidden && !motionPreference.matches) {
            animationFrame = requestAnimationFrame(animate);
        } else if (isVisible && !document.hidden) {
            drawFrame(0);
        }
    }

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('pointermove', (event) => {
        pointerPosition = (event.clientX / window.innerWidth - 0.5) * 2;
    }, { passive: true });
    motionPreference.addEventListener('change', syncAnimation);
    document.addEventListener('visibilitychange', syncAnimation);

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(([entry]) => {
            isVisible = entry.isIntersecting;
            syncAnimation();
        });
        observer.observe(canvas);
    }

    resizeCanvas();
    syncAnimation();
}

initializeHeroAnimation();
