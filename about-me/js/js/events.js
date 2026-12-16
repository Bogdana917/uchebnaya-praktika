console.log('Обработчики событий подключены');

// Задача 1. Обработка нажатия
const helloBtn = document.querySelector('#hello-btn');
const helloResult = document.querySelector('#hello-result');

helloBtn.addEventListener('click', function () {
    helloResult.textContent = 'Привет, студент!';
    helloResult.style.color = 'green';
    helloBtn.textContent = 'Уже нажато';
});

// Задача 2. Счётчик
let count = 0;

const counter = document.querySelector('#counter');
const plusBtn = document.querySelector('#plus-btn');
const minusBtn = document.querySelector('#minus-btn');
const plusFiveBtn = document.querySelector('#plus-five-btn');
const resetBtn = document.querySelector('#reset-btn');

plusBtn.addEventListener('click', function () {
    count = count + 1;
    counter.textContent = count;
});

minusBtn.addEventListener('click', function () {
    count = count - 1;
    counter.textContent = count;
});

plusFiveBtn.addEventListener('click', function () {
    count = count + 5;
    counter.textContent = count;
});

resetBtn.addEventListener('click', function () {
    count = 0;
    counter.textContent = count;
});

// Задача 3. Ввод имени
const nameInput = document.querySelector('#name-input');
const nameResult = document.querySelector('#name-result');

nameInput.addEventListener('input', function () {
    const userName = nameInput.value.trim();

    if (userName === '') {
        nameResult.textContent = 'Введите ваше имя';
    } else {
        nameResult.textContent =
            `Привет, ${userName}! Количество символов: ${userName.length}`;
    }
});

// Задача 4. Переключение оформления
const colorBox = document.querySelector('#color-box');
const colorBtn = document.querySelector('#color-btn');
const colorStatus = document.querySelector('#color-status');

let isBlue = false;

colorBtn.addEventListener('click', function () {
    if (isBlue === false) {
        colorBox.style.backgroundColor = 'lightblue';
        colorBox.style.color = 'blue';
        colorStatus.textContent = 'Цвет включён';
        isBlue = true;
    } else {
        colorBox.style.backgroundColor = 'white';
        colorBox.style.color = 'black';
        colorStatus.textContent = 'Цвет выключен';
        isBlue = false;
    }
});

// Задача 5. Проверка формы
const feedbackForm = document.querySelector('#feedback-form');
const feedbackName = document.querySelector('#feedback-name');
const formResult = document.querySelector('#form-result');

feedbackForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const userName = feedbackName.value.trim();

    if (userName === '') {
        formResult.textContent = 'Ошибка: введите ваше имя';
        formResult.style.color = 'red';
    } else {
        formResult.textContent =
            `Спасибо, ${userName}! Данные проверены.`;
        formResult.style.color = 'green';
    }
});