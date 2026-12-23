'use strict';

/* Завдання -2
Оголоси функцію formatMessage, яка очікує два параметри:

message — рядок повідомлення
maxLength — максимальна довжина рядка


Доповни функцію так:

Якщо довжина message дорівнює або менша за maxLength,
функція повертає початковий рядок без змін.
Якщо довжина перевищує maxLength,
функція обрізає рядок до maxLength символів і 
додає трикрапку "..." в кінці.

*/
function formatMessage(message, maxLength) {
  if (message.length <= maxLength) {
    return message;
  } else {
    const result = message.slice(0, maxLength);
    return `${result}...`;
  }
}

console.log(formatMessage('Curabitur ligula sapien', 16)); // "Curabitur ligula..."
console.log(formatMessage('Curabitur ligula sapien', 23)); // "Curabitur ligula sapien"
console.log(formatMessage('Vestibulum facilisis purus nec', 20)); // "Vestibulum facilisis..."
console.log(formatMessage('Vestibulum facilisis purus nec', 30)); // "Vestibulum facilisis purus nec"
console.log(formatMessage('Nunc sed turpis a felis in nunc fringilla', 15)); // "Nunc sed turpis..."
console.log(formatMessage('Nunc sed turpis a felis in nunc fringilla', 41)); // "Nunc sed turpis a felis in nunc fringilla"
