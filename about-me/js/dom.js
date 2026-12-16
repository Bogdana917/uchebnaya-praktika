console.log("DOM подключён");

// Задача 1. Изменение текста

const mainTitle = document.querySelector("#main-title");

mainTitle.textContent = "Моя первая работа с DOM";

const message = document.querySelector("#main-message");

message.textContent = "Теперь я умею менять содержимое страницы!";

mainTitle.textContent = "Практическая работа — Мулеева Богдана";

const mainStudent = document.querySelector("#main-student");

mainStudent.textContent = "ИС-2к-25";

console.log(mainTitle.textContent);

// Задача 2. Электронная визитка

const studentName = "Богдана Мулеева";
const studentGroup = "ИС-2к-25";

document.querySelector("#student-name").textContent =
    `Студент: ${studentName}`;

document.querySelector("#student-group").textContent =
    `Группа: ${studentGroup}`;

// Задача 3. Изменение стилей

const productCard = document.querySelector("#product-card");

productCard.style.backgroundColor = "#e8f4ff";
productCard.style.padding = "20px";
productCard.style.border = "2px solid blue";
productCard.style.borderRadius = "10px";
productCard.style.width = "300px";

const productPrice = document.querySelector("#product-price");

productPrice.style.color = "green";
productPrice.style.fontWeight = "bold";
productPrice.style.fontSize = "24px";

const productTitle = document.querySelector("#product-title");

productTitle.style.color = "blue";

// Задача 4. Работа со списком

const items = document.querySelectorAll("#subjects li");

console.log("Количество предметов:", items.length);

for (const item of items) {
    item.style.color = "darkblue";
    item.style.fontSize = "20px";
}

items[0].textContent = "Веб-разработка";

items[items.length - 1].style.fontWeight = "bold";

// Задача 5. Управление CSS-классами

const statusText = document.querySelector("#status");

statusText.classList.add("success");
statusText.textContent = "Статус: выполнено";