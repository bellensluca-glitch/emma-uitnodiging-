
let opened = false;

function openLetter() {
    if (opened) return;
    opened = true;

    const envelope = document.querySelector(".envelope");
    const flap = document.querySelector(".flap");
    const letter = document.getElementById("letter");

    flap.style.transform = "rotateX(180deg)";

    setTimeout(() => {
        envelope.style.display = "none";
        letter.style.display = "block";

        const noButton = document.getElementById("noButton");
        noButton.addEventListener("mouseenter", moveNoButton);
        noButton.addEventListener("touchstart", moveNoButton);
    }, 700);
}

function yes() {
    document.getElementById("letter").innerHTML = `
        <h1>jippiiii</h1>
        <p>nu ikke verry blijj!</p>
        <p>i love uuu ❤️</p>
    `;
}

function moveNoButton(event) {
    const button = document.getElementById("noButton");
    const rect = button.getBoundingClientRect();

    const maxX = window.innerWidth - rect.width - 20;
    const maxY = window.innerHeight - rect.height - 20;

    button.style.position = "fixed";
    button.style.left = Math.max(10, Math.random() * maxX) + "px";
    button.style.top = Math.max(10, Math.random() * maxY) + "px";
}
