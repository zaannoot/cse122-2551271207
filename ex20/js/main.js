const buttons = [...document.querySelectorAll(".thanh-nut .btn")];
const targetImg = document.getElementById("anh-hieu-ung");
const flipEffects = ["fx-fliph", "fx-flipv"];
let currentEffect = "fx-gray";

const setPressed = (btn, pressed) => {
  btn.classList.toggle("active", pressed);
  btn.setAttribute("aria-pressed", String(pressed));
};

const applyEffect = (fx) => {
  if (flipEffects.includes(fx)) {
    setPressed(buttons.find((btn) => btn.dataset.fx === fx), targetImg.classList.toggle(fx));
    return;
  }
  targetImg.classList.replace(currentEffect, fx);
  currentEffect = fx;
  buttons.forEach((btn) => {
    if (!flipEffects.includes(btn.dataset.fx)) setPressed(btn, btn.dataset.fx === fx);
  });
};

buttons.forEach((btn) => {
  btn.addEventListener("click", () => applyEffect(btn.dataset.fx));
});
