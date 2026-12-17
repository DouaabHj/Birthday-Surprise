
const openLetter = document.getElementById("openLetter");
const closeLetter = document.getElementById("closeLetter");
const letter = document.getElementById("letter");
const nextPage = document.getElementById("nextPage");

// Ouvrir la lettre
openLetter.addEventListener("click", function () {
    letter.classList.add("show");
});

// Fermer la lettre
closeLetter.addEventListener("click", function () {
    letter.classList.remove("show");
});

// Passer à la page 4
nextPage.addEventListener("click", function () {
    window.location.href = "indexp4.html";
});
