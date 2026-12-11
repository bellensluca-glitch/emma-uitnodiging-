
let opened = false;

function openLetter() {
    if (opened) return;
    opened = true;

    const envelope = document.querySelector(".envelope");
    const letter = document.getElementById("letter");
    const flap = document.querySelector(".flap");

    flap.style.transform = "rotateX(180deg)";

    setTimeout(() => {
        envelope.style.display = "none";
        letter.style.display = "block";
        letter.style.animation = "appear 1s ease";
    }, 700);
}

function yes() {
    document.getElementById("letter").innerHTML = `
        <h1>jippiiiiiiii</h1>
        <p>nu ikke blijjj !</p>
        <p>jippiiiiiii! ❤️</p>
    `;
}

const noButton = document.getElementById("noButton");

function moveNoButton(mouseX, mouseY) {
    const rect = noButton.getBoundingClientRect();

    const distance = 130;

    let x = Math.random() * (window.innerWidth - rect.width - 30) + 15;
    let y = Math.random() * (window.innerHeight - rect.height - 30) + 15;

    while (
        Math.abs(x - mouseX) < distance &&
        Math.abs(y - mouseY) < distance
    ) {
        x = Math.random() * (window.innerWidth - rect.width - 30) + 15;
        y = Math.random() * (window.innerHeight - rect.height - 30) + 15;
    }

    noButton.style.position = "fixed";
    noButton.style.left = x + "px";
    noButton.style.top = y + "px";
}

noButton.addEventListener("mouseenter", (event) => {
    moveNoButton(event.clientX, event.clientY);
});

noButton.addEventListener("touchstart", (event) => {
    const touch = event.touches[0];
    moveNoButton(touch.clientX, touch.clientY);
});
