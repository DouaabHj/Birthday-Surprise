
// Sélection des photos
const photos = document.querySelectorAll(".photo-card img");

// Création de la fenêtre d'agrandissement
const imageModal = document.createElement("div");
imageModal.className = "image-modal";

imageModal.innerHTML = `
    <span class="close-modal">&times;</span>
    <img class="expanded-image" alt="Photo agrandie">
`;

document.body.appendChild(imageModal);

const expandedImage = imageModal.querySelector(".expanded-image");
const closeModal = imageModal.querySelector(".close-modal");

// Agrandir une photo au clic
photos.forEach(function(photo) {
    photo.addEventListener("click", function() {
        expandedImage.src = photo.src;
        imageModal.classList.add("show");
    });
});

// Fermer la fenêtre
closeModal.addEventListener("click", function() {
    imageModal.classList.remove("show");
});

// Fermer en cliquant à l'extérieur
imageModal.addEventListener("click", function(event) {
    if (event.target === imageModal) {
        imageModal.classList.remove("show");
    }
});

// Fermer avec la touche Escape
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        imageModal.classList.remove("show");
    }
});

// Passer à la page 5
const nextPage = document.getElementById("nextPage");

if (nextPage) {
    nextPage.addEventListener("click", function() {
        window.location.href = "indexp5.html";
    });
}
