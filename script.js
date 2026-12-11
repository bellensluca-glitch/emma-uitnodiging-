
const envelope = document.getElementById("envelope");
const envelopeScreen = document.getElementById("envelopeScreen");
const flap = document.getElementById("flap");
const letter = document.getElementById("letter");

const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");

let opened = false;

envelope.addEventListener("click", () => {
    if (opened) return;

    opened = true;

    flap.style.transform = "rotateX(180deg)";

    setTimeout(() => {
        envelopeScreen.style.display = "none";
        letter.style.display = "block";
    }, 850);
});

yesButton.addEventListener("click", () => {
    letter.innerHTML = `
        <div class="letter-content">
            <h1>JAAAA! ❤️🥹</h1>
            <p>Ik ben echt superblij!</p>
            <p>Ik kijk ernaar uit om samen iets leuks te doen. ❤️</p>
        </div>
    `;
});

function moveNoButton(event) {
    const rect = noButton.getBoundingClientRect();

    const padding = 15;

    const maxX = window.innerWidth - rect.width - padding;
    const maxY = window.innerHeight - rect.height - padding;

    let x;
    let y;

    do {
        x = padding + Math.random() * Math.max(0, maxX - padding);
        y = padding + Math.random() * Math.max(0, maxY - padding);
    } while (
        Math.hypot(
            x + rect.width / 2 - event.clientX,
            y + rect.height / 2 - event.clientY
        ) < 150
    );

    noButton.style.position = "fixed";
    noButton.style.left = x + "px";
    noButton.style.top = y + "px";
    noButton.style.zIndex = "100";
}

noButton.addEventListener("mouseenter", moveNoButton);

noButton.addEventListener("touchstart", (event) => {
    const touch = event.touches[0];
    moveNoButton({
        clientX: touch.clientX,
        clientY: touch.clientY
    });
}, { passive: true });
