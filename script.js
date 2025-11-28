function openEnvelope() {
    const env = document.querySelector(".envelope");
    env.classList.add("opened");

    setTimeout(() => {
        document.getElementById("envelopeScreen").style.display = "none";
        document.getElementById("scrapbook").style.display = "flex";
    }, 900);
}

// Page Switch
function goTo(page) {
    document.querySelectorAll(".page").forEach(p => p.style.display = "none");
    document.getElementById("page" + page).style.display = "block";
}

goTo(1);

// Final Note Unfold
function unfoldNote() {
    document.querySelector(".fold-top").style.transform = "rotateX(-180deg)";
    document.querySelector(".fold-bottom").style.transform = "rotateX(180deg)";

    setTimeout(() => {
        document.getElementById("noteInner").style.opacity = 1;
    }, 500);
}
