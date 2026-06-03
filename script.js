const envelopeContainer = document.getElementById("envelope-container");

const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");

const restartBtns = document.querySelectorAll(".restart-btn");

function showScreen(screenId) {
  const screens = document.querySelectorAll(".screen");

  screens.forEach((screen) => {
    screen.classList.remove("active");
  });

  document.getElementById(screenId).classList.add("active");
}

/* PAGE 1 TO PAGE 2 */
envelopeContainer.addEventListener("click", () => {
  showScreen("question-screen");
});

/* YES BUTTON */
yesBtn.addEventListener("click", () => {
  showScreen("yes-screen");
});

/* NO BUTTON */
noBtn.addEventListener("click", () => {
  showScreen("no-screen");
});

/* BACK BUTTON */
restartBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    showScreen("intro-screen");
  });
});