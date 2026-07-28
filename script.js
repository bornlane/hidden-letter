// ============================
// Hidden Letter
// Step 4 - Open Envelope
// ============================

const envelope = document.getElementById("envelope");
const flap = document.querySelector(".flap");
const letterPeek = document.querySelector(".letterPeek");
const letterScene = document.getElementById("letterScene");
const intro = document.getElementById("intro")

let opened = false;

envelope.addEventListener("click", () => {

    if (opened) return;

    opened = true;

    // Open the flap
    flap.style.transform = "rotateX(180deg)";
    flap.style.transition = "1s ease";

    // Pull the paper upward
    letterPeek.style.transform =
        "translateX(-50%); translateY(-120px)";
        letterPeek.style.opacity = "1";

    letterPeek.style.transition =
        "1s ease";
// After the paper comes out,
// let the envelope fall away.

setTimeout(() => {

    envelope.style.transform =
        "scale(0.8)";

    envelope.style.opacity = "0.1";

    envelope.style.transition =
        "1.2s ease";
letterPeek.classList.add("openLetter");
setTimeout(() => {
    letterScene.classList.add("show");
    letterPeek.style.opacity = "0";
    intro.style.opacity = "0"
    intro.style.transition = ".5s";
},700);

}, 900);
});

const closeBtn = document.getElementById("closeLetter");

closeBtn.addEventListener("click", () => {

    // Hide the letter
    letterScene.classList.remove("show");
    intro.style.opacity = "1";

    // Bring envelope back
    envelope.style.opacity = "1";
    envelope.style.transform = "scale(1)";

    // Close the flap
    flap.style.transform = "rotateX(0deg)";

    // Put paper back
    letterPeek.style.transform = "translateX(-50%)";

    opened = false;

});