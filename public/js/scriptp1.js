
const startButton = document.getElementById("startButton");

startButton.addEventListener("click", function () {

    startButton.textContent = "حضّر روحك للمفاجأة... ♡";

    setTimeout(function () {
        window.location.href = "indexp2.html";
    }, 1000);

});
