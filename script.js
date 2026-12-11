
const envelope = document.getElementById("envelope");
const envelopeScreen = document.getElementById("envelopeScreen");
const flap = document.getElementById("flap");
const letter = document.getElementById("letter");

const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");

let opened = false;

// ENVELOP OPENEN
envelope.addEventListener("click", () => {
    if (opened) return;

    opened = true;
    flap.style.transform = "rotateX(180deg)";

    setTimeout(() => {
        envelopeScreen.style.display = "none";
        letter.style.display = "block";
    }, 850);
});

// JA-KNOP
yesButton.addEventListener("click", () => {
    letter.innerHTML = `
        <div class="letter-content">
            <h1>jippiiiii 🥹</h1>
            <p>ikke verry happy!</p>
            <p>i love uuu ❤️</p>
        </div>
    `;
});

// NEE-KNOP VERPLAATSEN
function moveNoButton(event) {
    const rect = noButton.getBoundingClientRect();

    const padding = 20;
    const maxX = window.innerWidth - rect.width - padding;
    const maxY = window.innerHeight - rect.height - padding;

    const pointerX = event.clientX;
    const pointerY = event.clientY;

    let x = padding;
    let y = padding;

    for (let i = 0; i < 50; i++) {
        const testX = padding + Math.random() * Math.max(0, maxX - padding);
        const testY = padding + Math.random() * Math.max(0, maxY - padding);

        const distance = Math.hypot(
            testX + rect.width / 2 - pointerX,
            testY + rect.height / 2 - pointerY
        );

        if (distance >= 150) {
            x = testX;
            y = testY;
            break;
        }
    }

    noButton.style.position = "fixed";
    noButton.style.left = x + "px";
    noButton.style.top = y + "px";
    noButton.style.zIndex = "100";
}

// COMPUTER
noButton.addEventListener("mouseenter", moveNoButton);

// GSM
noButton.addEventListener("touchstart", (event) => {
    event.preventDefault();

    const touch = event.touches[0];

    moveNoButton({
        clientX: touch.clientX,
        clientY: touch.clientY
    });
}, { passive: false });

// EXTRA: toetsenbord toegankelijk
noButton.addEventListener("focus", () => {
    noButton.blur();
});
