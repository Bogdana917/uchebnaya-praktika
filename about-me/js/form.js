console.log('Проверка формы подключена');

// ЗАДАЧА 1 И 2. ПРОВЕРКА ФОРМЫ

const form = document.querySelector('#registration-form');

const nameInput = document.querySelector('#student-name');
const emailInput = document.querySelector('#student-email');
const passwordInput = document.querySelector('#student-password');

const result = document.querySelector('#result');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (name === '') {
        result.textContent = 'Введите имя';
        result.className = 'error';
        return;
    }

    if (name.length < 2) {
        result.textContent = 'Имя слишком короткое';
        result.className = 'error';
        return;
    }

    if (name.length > 30) {
        result.textContent = 'Имя слишком длинное';
        result.className = 'error';
        return;
    }

    if (email === '') {
        result.textContent = 'Введите email';
        result.className = 'error';
        return;
    }

    if (!email.includes('@')) {
        result.textContent = 'Неправильный email';
        result.className = 'error';
        return;
    }

    if (password.trim() === '') {
        result.textContent = 'Введите пароль';
        result.className = 'error';
        return;
    }

    if (password.length < 6) {
        result.textContent = 'Пароль должен содержать минимум 6 символов';
        result.className = 'error';
        return;
    }

    result.textContent =
        `Данные проверены. Пользователь: ${name}, Email: ${email}`;

    result.className = 'success';
});

// ЗАДАЧА 3. LOCALSTORAGE

const saveBtn = document.querySelector('#save-name');
const showBtn = document.querySelector('#show-name');
const deleteBtn = document.querySelector('#delete-name');

const savedResult = document.querySelector('#saved-result');

// Сохранить имя

saveBtn.addEventListener('click', function() {

    const name = nameInput.value.trim();

    if (name === '') {
        savedResult.textContent = 'Сначала введите имя';
        return;
    }

    localStorage.setItem('studentName', name);

    savedResult.textContent = 'Имя сохранено';
});

// Показать имя

showBtn.addEventListener('click', function() {

    const name = localStorage.getItem('studentName');

    if (name === null) {
        savedResult.textContent = 'Имя не сохранено';
    } else {
        savedResult.textContent = 'Ваше имя: ' + name;
    }

});

// Удалить имя

deleteBtn.addEventListener('click', function() {

    localStorage.removeItem('studentName');

    savedResult.textContent = 'Имя удалено';

});

// САМОСТОЯТЕЛЬНО. СОХРАНЕНИЕ ГРУППЫ

const groupInput = document.querySelector('#student-group');
const saveGroup = document.querySelector('#save-group');
const showGroup = document.querySelector('#show-group');
const groupResult = document.querySelector('#group-result');

saveGroup.addEventListener('click', function() {

    const group = groupInput.value.trim();

    if (group === '') {
        groupResult.textContent = 'Введите группу';
        return;
    }

    localStorage.setItem('studentGroup', group);

    groupResult.textContent = 'Группа сохранена';

});

showGroup.addEventListener('click', function() {

    const group = localStorage.getItem('studentGroup');

    if (group === null) {
        groupResult.textContent = 'Группа не сохранена';
    } else {
        groupResult.textContent = 'Ваша группа: ' + group;
    }

});

// ЗАДАЧА 4. ЗАПОМИНАНИЕ ТЕМЫ

const themeBtn = document.querySelector('#theme-btn');
const themeResult = document.querySelector('#theme-result');

function showTheme() {

    const theme = localStorage.getItem('theme');

    if (theme === 'dark') {
        document.body.classList.add('dark');
        themeResult.textContent = 'Тёмная тема включена';
    } else {
        document.body.classList.remove('dark');
        themeResult.textContent = 'Светлая тема включена';
    }

}

themeBtn.addEventListener('click', function() {

    const


rk = document.body.classList.toggle('dark');

    if (isDark) {
        localStorage.setItem('theme', 'dark');
        themeResult.textContent = 'Тёмная тема включена';
    } else {
        localStorage.setItem('theme', 'light');
        themeResult.textContent = 'Светлая тема включена';
    }

});

// САМОСТОЯТЕЛЬНАЯ ИТОГОВАЯ ЧАСТЬ
// МОИ НАСТРОЙКИ

const languageInput =
    document.querySelector('#favorite-language');

const saveLanguage =
    document.querySelector('#save-language');

const loadLanguage =
    document.querySelector('#load-language');

const clearLanguage =
    document.querySelector('#clear-language');

const languageResult =
    document.querySelector('#language-result');

// Сохранить язык

saveLanguage.addEventListener('click', function() {

    const language = languageInput.value.trim();

    if (language === '') {
        languageResult.textContent =
            'Введите любимый язык программирования';
        return;
    }

    localStorage.setItem('favoriteLanguage', language);

    languageResult.textContent = 'Язык сохранён';

});

// Загрузить язык

loadLanguage.addEventListener('click', function() {

    const language =
        localStorage.getItem('favoriteLanguage');

    if (language === null) {
        languageResult.textContent = 'Данные не найдены';
    } else {
        languageInput.value = language;
        languageResult.textContent =
            'Ваш любимый язык: ' + language;
    }

});

// Очистить язык

clearLanguage.addEventListener('click', function() {

    localStorage.removeItem('favoriteLanguage');

    languageInput.value = '';

    languageResult.textContent = 'Данные удалены';

});

// ВОССТАНОВЛЕНИЕ ТЕМЫ ПОСЛЕ ОБНОВЛЕНИЯ

window.addEventListener('load', function() {

    showTheme();

}); isDa