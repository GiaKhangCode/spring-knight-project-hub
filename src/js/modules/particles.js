export class CherryBlossom {
    constructor(canvasWidth, canvasHeight) {
        this.canvasWidth = canvasWidth;
        this.canvasHeight = canvasHeight;
        this.reset(true);
    }

    reset(initial = false) {
        this.x = Math.random() * this.canvasWidth;
        this.y = initial ? Math.random() * this.canvasHeight : -20;
        this.size = Math.random() * 6 + 4; // 4 - 10px
        this.speedY = Math.random() * 1.5 + 0.5;
        this.speedX = Math.random() * 2 - 1;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.03;
        this.opacity = Math.random() * 0.5 + 0.3;
        this.fill = `rgba(255, 183, 197, ${this.opacity.toFixed(2)})`;
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.y * 0.01) * 0.5;
        this.rotation += this.rotationSpeed;
        if (this.y > this.canvasHeight + 20) this.reset();
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.fillStyle = this.fill;
        ctx.beginPath();
        ctx.bezierCurveTo(0, 0, this.size / 2, -this.size / 2, this.size, 0);
        ctx.bezierCurveTo(this.size, 0, this.size / 2, this.size / 2, 0, 0);
        ctx.fill();
        ctx.restore();
    }
}

export const initParticleSystem = (canvas, { count = 40 } = {}) => {
    const ctx = canvas.getContext('2d');
    const particles = [];
    let rafId = null;

    const resize = () => {
        canvas.width = canvas.clientWidth;
        canvas.height = canvas.clientHeight;
        particles.forEach((p) => {
            p.canvasWidth = canvas.width;
            p.canvasHeight = canvas.height;
        });
    };

    const frame = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p) => {
            p.update();
            p.draw(ctx);
        });
        rafId = requestAnimationFrame(frame);
    };

    const start = () => {
        if (rafId === null) rafId = requestAnimationFrame(frame);
    };
    const stop = () => {
        if (rafId !== null) cancelAnimationFrame(rafId);
        rafId = null;
    };

    resize();
    for (let i = 0; i < count; i++) {
        particles.push(new CherryBlossom(canvas.width, canvas.height));
    }

    return { resize, start, stop };
};
