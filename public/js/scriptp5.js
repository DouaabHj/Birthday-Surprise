
// ==================================
// OUVRIR ET FERMER CHAQUE CARTE
// ==================================

const cards = document.querySelectorAll(".reason-card");

cards.forEach((card) => {

    card.addEventListener("click", () => {

        card.classList.toggle("flipped");

        const isFlipped = card.classList.contains("flipped");

        card.setAttribute("aria-pressed", isFlipped);

    });

});

// ==================================
// PASSER A LA PAGE 6
// ==================================

const nextButton = document.getElementById("nextPage");

if (nextButton) {

    nextButton.addEventListener("click", () => {

        window.location.href = "indexp6.html";

    });

}
