// Створити розмітку з кнопкою та текстовим полем.
// За допомогою JavaScript отримати доступ до кнопки та текстового поля за їх ідентифікаторами та змінити текст на кнопці на значення текстового поля.
const text = document.querySelector("#text");
const btn = document.querySelector("#btn");

btn.addEventListener("click", () => {
  btn.textContent = text.textContent;
});
