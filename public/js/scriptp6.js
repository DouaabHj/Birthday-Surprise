
const greetingButton = document.getElementById("greetingButton");
const wishButton = document.getElementById("wishButton");

const modal = document.getElementById("messageModal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const closeModal = document.getElementById("closeModal");



const confettiContainer =
    document.getElementById("confettiContainer");

// 1. Greeting message

greetingButton.addEventListener("click", () => {

    modalTitle.textContent = "كل عام وأنت بخير ♡";

    modalText.textContent =
        "نتمنالك سنة جديدة مليانة فرحة ونجاحات، " +
        "وتتحقق فيها كل أحلامك وأمنياتك.\n\n" +
        "ربي يعطيك الصحة وراحة البال، " +
        "ويديم عليك الضحكة والسعادة.\n\n" +
        "تستحق كل حاجة حلوة في الدنيا. ♡";

    modal.classList.add("show");
});

// 2. Make a Wish



 // 2. Make a Wish

wishButton.addEventListener("click", () => {

    const birthdayPage = document.querySelector(".birthday-page");

    // Magical atmosphere
    birthdayPage.classList.add("wish-moment");

    // Stars around the cake
    createMagicStars();

    // Candle smoke effect
    
function extinguishCandles() {

    const page = document.querySelector(".birthday-page");

    const candlePositions = [
        { left: "15.5%", top: "20.5%" },
        { left: "23.5%", top: "20.5%" }
    ];

    candlePositions.forEach((position, index) => {

        // Hide the flame visually
        const cover = document.createElement("span");
        cover.className = "flame-cover";

        cover.style.left = position.left;
        cover.style.top = position.top;
        cover.style.animationDelay = (index * 0.2) + "s";

        page.appendChild(cover);

        // Add smoke
        const smoke = document.createElement("span");
        smoke.className = "candle-smoke";

        smoke.style.left = `calc(${position.left} + 5px)`;
        smoke.style.top = position.top;
        smoke.style.animationDelay = (index * 0.2) + "s";

        page.appendChild(smoke);

        setTimeout(() => {
            cover.remove();
            smoke.remove();
        }, 3500);
    });
}


    // Confetti
    launchConfetti();

    // Button animation
    wishButton.classList.add("magic-active");
    wishButton.innerHTML = "✨ Your wish is on its way...";
    wishButton.disabled = true;

    // Show the surprise message
    setTimeout(() => {

        modalTitle.textContent = "Make a Wish ✨";

        modalText.textContent =
            "Close your eyes...\n\n" +
            "Take a deep breath and make a wish.\n\n" +
            "May this new chapter bring you happiness, " +
            "success, unforgettable memories " +
            "and everything your heart wishes for. ♡";

        modal.classList.add("show");

    }, 2500);

});


// Create magical stars around the cake

function createMagicStars() {

    const page = document.querySelector(".birthday-page");

    const positions = [
        [8, 35], [27, 20], [35, 48],
        [12, 65], [30, 72], [38, 32],
        [6, 50], [25, 58], [40, 65],
        [18, 15], [33, 12], [4, 75]
    ];

    positions.forEach((position, index) => {

        const star = document.createElement("span");

        star.className = "magic-star";
        star.textContent = "✦";

        star.style.left = position[0] + "%";
        star.style.top = position[1] + "%";
        star.style.animationDelay = (index * 0.15) + "s";

        page.appendChild(star);

        setTimeout(() => {
            star.remove();
        }, 4000);
    });
}


// Candle extinguishing effect

function extinguishCandles() {

    const page = document.querySelector(".birthday-page");

    // Approximate positions of the two candle flames
    const candlePositions = [
        { left: "16.5%", top: "22%" },
        { left: "24.5%", top: "22%" }
    ];

    candlePositions.forEach((position, index) => {

        const smoke = document.createElement("span");

        smoke.className = "candle-smoke";
        smoke.style.left = position.left;
        smoke.style.top = position.top;
        smoke.style.animationDelay = (index * 0.25) + "s";

        page.appendChild(smoke);

        setTimeout(() => {
            smoke.remove();
        }, 2500);
    });
}



// 3. Close modal

closeModal.addEventListener("click", () => {
    modal.classList.remove("show");
});

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.classList.remove("show");
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        modal.classList.remove("show");
    }
});

// 4. Confetti

function launchConfetti() {

    const colors = [
        "#f7d9ad",
        "#e8a5a8",
        "#a52e4d",
        "#fff0df",
        "#d99a55"
    ];

    for (let i = 0; i < 100; i++) {

        const piece = document.createElement("div");

        piece.classList.add("confetti");

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        piece.style.animationDelay =
            Math.random() * 1.5 + "s";

        confettiContainer.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 6000);
    }
}

// 5. Birthday Music

const song = document.getElementById("birthdaySong");
const musicButton = document.getElementById("musicButton");
const musicIcon = document.getElementById("musicIcon");

song.volume = 0.35;

// Update music button
function updateMusicButton() {
    if (song.paused) {
        musicIcon.textContent = "▶";
        musicButton.classList.remove("playing");
    } else {
        musicIcon.textContent = "♫";
        musicButton.classList.add("playing");
    }
}

// Try automatic playback when page opens
window.addEventListener("load", async () => {
    try {
        await song.play();
        updateMusicButton();
    } catch (error) {
        // Browser blocked autoplay
        updateMusicButton();
    }
});

// Manual play / pause
musicButton.addEventListener("click", async () => {
    try {
        if (song.paused) {
            await song.play();
        } else {
            song.pause();
        }

        updateMusicButton();

    } catch (error) {
        console.log("Impossible de lire la musique :", error);
    }
});

song.addEventListener("play", updateMusicButton);
song.addEventListener("pause", updateMusicButton);