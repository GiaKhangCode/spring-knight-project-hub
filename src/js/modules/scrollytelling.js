export const drawImageCover = (ctx, img, canvasWidth, canvasHeight) => {
    const imgRatio = img.width / img.height;
    const canvasRatio = canvasWidth / canvasHeight;
    let renderWidth, renderHeight;

    if (canvasRatio > imgRatio) {
        renderWidth = canvasWidth;
        renderHeight = canvasWidth / imgRatio;
    } else {
        renderHeight = canvasHeight;
        renderWidth = canvasHeight * imgRatio;
    }

    // Căn giữa (center-crop). Frame phủ kín canvas nên không cần clearRect.
    const x = (canvasWidth - renderWidth) / 2;
    const y = (canvasHeight - renderHeight) / 2;
    ctx.drawImage(img, x, y, renderWidth, renderHeight);
};

export const lerp = (start, end, factor) => start + (end - start) * factor;

export const setupObserver = () => {
    const targets = document.querySelectorAll('.fade-element');
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.2 }
    );
    targets.forEach((el) => observer.observe(el));
};
