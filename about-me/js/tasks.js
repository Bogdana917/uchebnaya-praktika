// Задача 1. Переменные

let studentName = "Богдана";
let studentAge = 17;
let group = "ИС-2к-25";

console.log("Имя студента:", studentName);
console.log("Возраст:", studentAge);
console.log("Группа:", group);

studentAge = 18;
console.log("Новый возраст:", studentAge);

// Задача 2. Типы данных

const name = "Богдана";
const age = 17;
const isStudent = true;
let city;
const emptyValue = null;

console.log("Тип name:", typeof name);
console.log("Тип age:", typeof age);
console.log("Тип isStudent:", typeof isStudent);
console.log("Тип city:", typeof city);
console.log("Значение emptyValue:", emptyValue);

// Задача 3. Арифметика

const width = 8;
const height = 5;

console.log("Площадь:", width * height);
console.log("Периметр:", 2 * (width + height));

// Средний балл
const mark1 = 5;
const mark2 = 4;
const mark3 = 5;

const average = (mark1 + mark2 + mark3) / 3;
console.log("Средний балл:", average.toFixed(2));

// Перевод минут в часы
const totalMinutes = 135;
const hours = Math.floor(totalMinutes / 60);
const minutes = totalMinutes % 60;

console.log(`${totalMinutes} минут = ${hours} ч ${minutes} мин`);

// Самостоятельное задание: скидка
const price = 1200;
const discountPercent = 15;
const discount = price * discountPercent / 100;
const finalPrice = price - discount;

console.log("Размер скидки:", discount, "руб.");
console.log("Цена со скидкой:", finalPrice, "руб.");

// Задача 4. Строки

const cityName = "Чебоксары";

console.log(cityName.length);
console.log(cityName.trim());
console.log(cityName.toLowerCase());
console.log(cityName.toUpperCase());

const text = "Практика по веб-разработке";

console.log(text.slice(0, 8));
console.log(text.includes("веб"));

const greeting = `Привет, ${studentName}! Добро пожаловать на сайт.`;
console.log(greeting);

// Самостоятельное задание со своей фразой
const myPhrase = "Я изучаю JavaScript и создаю сайты";

console.log("Длина фразы:", myPhrase.length);
console.log("Первые пять символов:", myPhrase.slice(0, 5));
console.log("Фраза заглавными буквами:", myPhrase.toUpperCase());
console.log("Есть ли слово JavaScript:", myPhrase.includes("JavaScript"));

console.log("Привет")