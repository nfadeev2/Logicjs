"use strict";

console.log("=== Проверка на кредит ===");

const ageInput = prompt("Введите ваш возраст:");
const incomeInput = prompt("Введите ваш доход (₽):");
const overdueInput = prompt("Есть ли просроченные платежи? (да/нет):");

const age = Number(ageInput);
const income = Number(incomeInput);

let hasOverdue;
hasOverdue = overdueInput === "да" ? true : false;

console.log(`Ваш возраст: ${age}, Ваш доход: ${income}, Просрочки: ${hasOverdue}`);

if (age >= 21 && age <= 65 && income > 50000 && hasOverdue === false) {
  alert("Кредит одобрен!");
  console.log("Кредит одобрен!");
} else {
  alert("Кредит отклонён");
  console.log("Кредит отклонён");

  if (age < 21 || age > 65) {
    console.log("Причина отказа: Возраст должен быть от 21 до 65 лет");
  }

  if (income <= 50000) {
    console.log("Причина отказа: Доход должен быть больше 50000");
  }

  if (hasOverdue === true) {
    console.log("Причина отказа: Есть просроченные платежи");
  }
}