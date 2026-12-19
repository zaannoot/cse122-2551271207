const buttons = [...document.querySelectorAll(".thanh-nut .btn")];
const targetImg = document.getElementById("anh-hieu-ung");
let currentEffect = targetImg.classList[0] || "fx-gray";

const setPressed = (btn, pressed) => {
  btn.classList.toggle("active", pressed);
  btn.setAttribute("aria-pressed", String(pressed));
};

const applyEffect = (fx) => {
  targetImg.classList.replace(currentEffect, fx);
  currentEffect = fx;
  buttons.forEach((btn) => setPressed(btn, btn.dataset.fx === fx));
};

buttons.forEach((btn) => {
  btn.addEventListener("click", () => applyEffect(btn.dataset.fx));
});
