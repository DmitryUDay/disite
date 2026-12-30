const phrases = [
    "привлекают клиентов",
    "ведут бизнес",
    "продают 24/7",
    "растут в поиске",
    "собирают заявки",
    "повышают конверсию",
    "держат аудиторию",
    "увеличивают прибыль",
    "создают доверие",
];

const TYPE_SPEED = 55;
const DELETE_SPEED = 30;

const PAUSE_AFTER = 1800;
const PAUSE_BEFORE = 300;

const el = document.getElementById("rotator");
let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function tick() {
    const current = phrases[phraseIndex];

    if (!deleting) {
        charIndex++;
        el.textContent = current.slice(0, charIndex);

        if (charIndex === current.length) {
            deleting = true;
            setTimeout(tick, PAUSE_AFTER);
            return;
        }
        setTimeout(tick, TYPE_SPEED);
    } else {
        charIndex--;
        el.textContent = current.slice(0, charIndex);

        if (charIndex === 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            setTimeout(tick, PAUSE_BEFORE);
            return;
        }
        setTimeout(tick, DELETE_SPEED);
    }
}

tick();