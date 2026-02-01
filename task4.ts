/* eslint-disable @typescript-eslint/no-unused-vars */
const order = "Order#1456; date=2026-01-26 09:07:05; amount=15.3";

const part1 = "Order#";
const part2 = "date=";
const part3 = "amount=";

const orderNumber = order.slice(order.indexOf(part1) + part1.length, order.indexOf(";"));

const date = order.substring(order.indexOf(part2) + part2.length, order.lastIndexOf(";"));
const dateNew = new Date(date);
const day = dateNew.getDate().toString().padStart(2, "0");
const month = (dateNew.getMonth() + 1).toString().padStart(2, "0");
const year = dateNew.getFullYear().toString().padStart(2, "0");
const hours = dateNew.getHours().toString().padStart(2, "0");
const minutes = dateNew.getMinutes().toString().padStart(2, "0");

const amount = order.slice(order.indexOf(part3) + part3.length);
const amountInt = Number.parseFloat(amount);
const sum = Math.ceil(amountInt);

// преобразовать строку в формат:
// Заказ № 1456 от 26/01/2026 09:07 на сумму 16 рублей


const result = `Заказ № ${orderNumber} от ${day}/${month}/${year} ${hours}:${minutes} на сумму ${sum} рублей`;
console.log(result);
