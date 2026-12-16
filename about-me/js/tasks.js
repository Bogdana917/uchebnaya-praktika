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

console.log("Привет");
// ===== Пара 23: условия и циклы =====

// Задача 5. Чётное или нечётное, знак числа
const number = 17;

if (number % 2 === 0) {
    console.log(number + " — чётное");
} else {
    console.log(number + " — нечётное");
}

if (number > 0) {
    console.log("Положительное");
} else if (number < 0) {
    console.log("Отрицательное");
} else {
    console.log("Ноль");
}

const userNumber = Number(prompt("Введите целое число"));

if (Number.isNaN(userNumber)) {
    console.log("Это не число");
} else if (userNumber % 2 === 0) {
    console.log(userNumber + " — чётное");
} else {
    console.log(userNumber + " — нечётное");
}
// Задача 6. Оценка по баллам
const score = 78;
let mark;

if (score < 0 || score > 100) {
    console.log("Ошибка: баллы должны быть от 0 до 100");
} else if (score >= 90) {
    mark = 5;
} else if (score >= 75) {
    mark = 4;
} else if (score >= 60) {
    mark = 3;
} else {
    mark = 2;
}

if (score >= 0 && score <= 100) {
    console.log(`Баллов: ${score}, оценка: ${mark}`);
}

// Проверка разницы между == и ===
console.log(5 == "5");
console.log(5 === "5");
// ===== Задача 7. День недели =====

const dayNumber = 3;
let dayName;

switch (dayNumber) {
    case 1:
        dayName = 'понедельник';
        break;
    case 2:
        dayName = 'вторник';
        break;
    case 3:
        dayName = 'среда';
        break;
    case 4:
        dayName = 'четверг';
        break;
    case 5:
        dayName = 'пятница';
        break;
    case 6:
        dayName = 'суббота';
        break;
    case 7:
        dayName = 'воскресенье';
        break;
    default:
        dayName = 'такого дня нет';
}

console.log(`День ${dayNumber}: ${dayName}`);

const isWeekend = dayNumber === 6 || dayNumber === 7;
console.log('Выходной:', isWeekend);
// Времена года

const monthNumber = 12;
let season;

switch (monthNumber) {
    case 12:
    case 1:
    case 2:
        season = 'зима';
        break;

    case 3:
    case 4:
    case 5:
        season = 'весна';
        break;

    case 6:
    case 7:
    case 8:
        season = 'лето';
        break;

    case 9:
    case 10:
    case 11:
        season = 'осень';
        break;

    default:
        season = 'такого месяца нет';
}

console.log(`Месяц ${monthNumber}: ${season}`);
// ===== Задача 8. Циклы =====

// Таблица умножения на 7
for (let i = 1; i <= 10; i++) {
    console.log(`${7} x ${i} = ${7 * i}`);
}


const n = 5;
let sum = 0;
let k = 1;

while (k <= n) {
    sum = sum + k;
    k = k + 1;
}

console.log(`Сумма чисел от 1 до ${n}: ${sum}`);
let counter = 1;

while (counter <= 10) {

    if (counter === 3) {
        counter++;
        continue;
    }

    if (counter === 8) {
        break;
    }

    console.log(counter);
    counter++;

}// Таблица умножения на счастливое число 3

const luckyNumber = 3;

for (let i = 1; i <= 10; i++) {
    console.log(`${luckyNumber} x ${i} = ${luckyNumber * i}`);
}

// ===== Задача 9. Функции =====

function greet(name) {
    return `Привет, ${name}! Добро пожаловать на сайт.`;
}

console.log(greet(studentName));

function test() {
    const inside = 'внутри';
    console.log(inside);
}

test();
// console.log(inside);

function getMark(points) {
    if (points >= 90) {
        return 5;
    } else if (points >= 75) {
        return 4;
    } else if (points >= 60) {
        return 3;
    } else {
        return 2;
    }
}

console.log(getMark(95));
console.log(getMark(80));
console.log(getMark(65));
console.log(getMark(30));

// ===== Задача 10. Стрелочные функции =====

const square = (number) => number * number;
const sumNumbers = (a, b) => a + b;
const getMaximum = (a, b) => a > b ? a : b;

console.log(square(7));
console.log(sumNumbers(30, 38));
console.log(getMaximum(5, 3));

// ===== Задача 11. Массивы =====

const subjects = ['Математика', 'Физика', 'История'];

console.log('Длина массива:', subjects.length);
console.log('Первый предмет:', subjects[0]);

const removedSubject = subjects.pop();
console.log('Удалённый предмет:', removedSubject);

const grades = [5, 4, 4, 4, 4];

function getAverage(list) {
    const total = list.reduce((sum, grade) => sum + grade, 0);
    return total / list.length;
}

console.log('Средняя оценка:', getAverage(grades).toFixed(2));
console.log('Лучшая оценка:', Math.max(...grades));
console.log(subjects[10]);

// ===== Задача 12. map и filter =====

const numbers = [2, 4, 6, 8, 10];

const doubled = numbers.map(number => number * 2);
const big = numbers.filter(number => number > 5);

console.log('Удвоенные числа:', doubled);
console.log('Числа больше 5:', big);
console.log('Исходный массив:', numbers);

// ===== Самостоятельная часть пары 24 =====

function analyzeGrades(list) {
    console.log('Количество оценок:', list.length);
    console.log('Средний балл:', getAverage(list).toFixed(2));

    const twos = list.filter(grade => grade === 2);
    console.log('Количество двоек:', twos.length);
}

analyzeGrades(grades);