// Створити розмітку зі списком елементів.
// За допомогою JavaScript отримати доступ до першого елемента списку та змінити його вміст на новий текст.
const list = document.querySelector(".list");
const firstElement = list.firstElementChild;
console.log(firstElement);
firstElement.textContent = "cute cat";
