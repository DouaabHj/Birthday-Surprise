
const codeForm = document.getElementById("codeForm");
const secretCode = document.getElementById("secretCode");
const message = document.getElementById("message");
const enterButton = document.getElementById("enterButton");

const correctCode = "20122003";

codeForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const enteredCode = secretCode.value.trim();

    if (enteredCode === correctCode) {

        message.textContent = "برافو! الكود صحيح ♡";
        enterButton.textContent = "نحضّرو المفاجأة...";

        enterButton.disabled = true;

        setTimeout(function() {
            window.location.href = "indexp3.html";
        }, 1200);

    } else {

        message.textContent = "الكود غالط، عاود جرّب ♡";

        secretCode.value = "";
        secretCode.focus();

    }

});
