// JS
const showBtn = document.getElementById("showBtn");
const popup = document.getElementById("popup");
const okBtn = document.getElementById("okBtn");

// Показ модального окна
showBtn.addEventListener("click", () => {
  popup.style.display = "flex";
});

// Закрытие окна кнопкой ОК
okBtn.addEventListener("click", () => {
  popup.style.display = "none";
});

// Закрытие окна кликом вне коробки
popup.addEventListener("click", (e) => {
  if (e.target === popup) popup.style.display = "none";
});