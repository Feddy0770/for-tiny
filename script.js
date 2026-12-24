const openButton = document.getElementById("open-gift");

const welcomeScreen = document.getElementById("welcome-screen");

const giftScreen = document.getElementById("gift-screen");

const bunnyScreen = document.getElementById("bunny");

openButton.addEventListener("click", function() {
    welcomeScreen.style.display = "none";
    giftScreen.style.display = "block";
});

const envelopeButton = document.getElementById("envelope-button");

envelopeButton.addEventListener("click", function(event) {
    // Keep it open if she clicks or scrolls inside the letter
    if (envelopeButton.classList.contains("open") && event.target.closest(".letter")) {
        return;
    }

    envelopeButton.classList.toggle("open");
});

const bunnyButton = document.getElementById("bunny-button");

bunnyButton.addEventListener("click", function() {
    giftScreen.style.display = "none";
    bunnyScreen.style.display = "block";
});

const backButton = document.getElementById("back-button");

backButton.addEventListener("click", function() {
    bunnyScreen.style.display = "none";
    giftScreen.style.display = "block";
});