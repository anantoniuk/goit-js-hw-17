// Створити розмітку з посиланням та зображенням.
// За допомогою JavaScript отримати доступ до посилання та змінити значення атрибута "href" на нову URL-адресу.
// Також отримати доступ до зображення та додати новий атрибут "alt" з описом зображення.
const link = document.querySelector("[data-link]");
const photo = document.querySelector("[data-img]");

link.href = "https://www.pinterest.com/pin/63331938505014846/";

photo.alt = "dog with rose";
