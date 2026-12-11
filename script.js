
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
        <h1>JAAAA? ❤️🥹</h1>
        <p>Dit maakt mij echt superblij!</p>
        <p>Ik kijk ernaar uit! ❤️</p>
    `;
}
s
