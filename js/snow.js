let snowInstance = null;
function toggleSnow(options = {}) {
    const canvas = document.getElementById("snowCanvas");
    const ctx = canvas.getContext("2d");

    if (snowInstance) {
        snowInstance.stop();
        snowInstance = null;
        return false;
    }

    const count   = options.count   ?? 120;
    const minSize = options.minSize ?? 1;
    const maxSize = options.maxSize ?? 4;
    const speedY  = options.speedY  ?? [0.3, 1.2];
    const speedX  = options.speedX  ?? [-0.4, 0.4];
    const color   = options.color   ?? "rgba(255,255,255,0.85)";
    const wind    = options.wind    ?? 0.01;

    let flakes = [];
    let rafId = null;

    function resize() {
        canvas.width  = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    function rand(min, max) {
        return Math.random() * (max - min) + min;
    }

    function createFlake() {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: rand(minSize, maxSize),
            vy: rand(speedY[0], speedY[1]),
            vx: rand(speedX[0], speedX[1]),
            phase: Math.random() * Math.PI * 2,
            sway: rand(0.3, 1.2)
        };
    }

    function init() {
        flakes = [];
        for (let i = 0; i < count; i++) flakes.push(createFlake());
    }

    function loop() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (const f of flakes) {
        f.phase += wind;
        f.x += f.vx + Math.sin(f.phase) * f.sway;
        f.y += f.vy;

        if (f.y > canvas.height + f.r) {
            f.y = -f.r;
            f.x = Math.random() * canvas.width;
        }
        if (f.x > canvas.width + f.r) f.x = -f.r;
        if (f.x < -f.r) f.x = canvas.width + f.r;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        }

        rafId = requestAnimationFrame(loop);
    }

    function stop() {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        window.removeEventListener("resize", resize);
    }

    function start() {
        resize();
        init();
        loop();
        window.addEventListener("resize", resize);
    }

    start();

    snowInstance = { start, stop };
    return true;
}