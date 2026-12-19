
// ===== DA PC MASTER =====

let currentLanguage = "kk";

// LANGUAGE SWITCH
function toggleLanguage() {
    currentLanguage = currentLanguage === "kk" ? "ru" : "kk";

    document.getElementById("langBtn").textContent =
        currentLanguage === "kk" ? "RU" : "KZ";

    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-kz]").forEach(element => {
        element.textContent =
            element.getAttribute(
                currentLanguage === "kk" ? "data-kz" : "data-ru"
            );
    });

    const select = document.getElementById("serviceSelect");

    Array.from(select.options).forEach(option => {
        option.textContent = option.getAttribute(
            currentLanguage === "kk" ? "data-kz" : "data-ru"
        );
    });

    document.getElementById("chatInput").placeholder =
        currentLanguage === "kk"
            ? "Сұрағыңызды жазыңыз..."
            : "Напишите ваш вопрос...";

    document.getElementById("welcomeMessage").textContent =
        currentLanguage === "kk"
            ? "Сәлем! Мен NovaBot көмекшісімін. Қандай көмек керек?"
            : "Здравствуйте! Я NovaBot. Чем могу помочь?";
}

// MOBILE MENU
function toggleMenu() {
    document.getElementById("navigation").classList.toggle("active");
}

// CALCULATOR
function calculatePrice() {
    const select = document.getElementById("serviceSelect");
    const price = Number(select.value);

    document.getElementById("price").textContent =
        price.toLocaleString("ru-RU") + " ₸";
}

document.getElementById("serviceSelect").addEventListener(
    "change",
    calculatePrice
);

// NOVABOT
function toggleChat() {
    const chat = document.getElementById("chatBox");

    chat.style.display =
        chat.style.display === "block" ? "none" : "block";
}

// BOT ANSWERS
function getBotAnswer(message) {
    const text = message.toLowerCase();

    if (
        text.includes("windows") ||
        text.includes("виндовс")
    ) {
        return currentLanguage === "kk"
            ? "Windows орнату қызметінің бастапқы бағасы 5 000 ₸."
            : "Установка Windows стоит от 5 000 ₸.";
    }

    if (
        text.includes("вирус") ||
        text.includes("virus")
    ) {
        return currentLanguage === "kk"
            ? "Вирустарды жою қызметі 3 000 ₸ бастап."
            : "Удаление вирусов стоит от 3 000 ₸.";
    }

    if (
        text.includes("тазалау") ||
        text.includes("чистка") ||
        text.includes("пыль")
    ) {
        return currentLanguage === "kk"
            ? "Компьютерді тазалау 4 000 ₸ бастап."
            : "Чистка компьютера стоит от 4 000 ₸.";
    }

    if (
        text.includes("баға") ||
        text.includes("цена") ||
        text.includes("стоимость")
    ) {
        return currentLanguage === "kk"
            ? "Қызмет бағалары 2 000 ₸ бастап. Калькуляторды пайдаланыңыз."
            : "Цены на услуги начинаются от 2 000 ₸. Используйте калькулятор.";
    }

    if (
        text.includes("сәлем") ||
        text.includes("привет") ||
        text.includes("здравствуйте")
    ) {
        return currentLanguage === "kk"
            ? "Сәлем! Мен NovaBot көмекшісімін. Сізге қалай көмектесе аламын?"
            : "Здравствуйте! Я NovaBot. Чем могу вам помочь?";
    }

    return currentLanguage === "kk"
        ? "Сұрағыңызды нақтырақ жазыңыз. Мен компьютер жөндеу қызметтері туралы көмектесе аламын."
        : "Уточните вопрос. Я могу помочь с информацией об услугах ремонта компьютеров.";
}

// SEND MESSAGE
function sendMessage() {
    const input = document.getElementById("chatInput");
    const messages = document.getElementById("chatMessages");

    const message = input.value.trim();

    if (!message) return;

    const userMessage = document.createElement("div");
    userMessage.className = "user-message";
    userMessage.textContent = message;

    messages.appendChild(userMessage);

    input.value = "";

    const botMessage = document.createElement("div");
    botMessage.className = "bot-message";
    botMessage.textContent = getBotAnswer(message);

    messages.appendChild(botMessage);

    messages.scrollTop = messages.scrollHeight;
}

// INITIALIZATION
calculatePrice();

console.log("DA PC Master успешно запущен!");
console.log("NovaBot готов к работе!");

const orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("clientName").value.trim();
    const phone = document.getElementById("clientPhone").value.trim();
    const service = document.getElementById("orderService").value;

    const order = {
        name: name,
        phone: phone,
        service: service,
        date: new Date().toLocaleString()
    };

    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(order);

    localStorage.setItem("orders", JSON.stringify(orders));

    document.getElementById("orderMessage").textContent =
        "Заявка успешно сохранена!";

    orderForm.reset();
});

function showOrders() {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const list = document.getElementById("ordersList");

    if (orders.length === 0) {
        list.innerHTML = "<p>Заявок пока нет.</p>";
        return;
    }

    list.innerHTML = "";

    orders.forEach((order, index) => {
        const item = document.createElement("div");
        item.className = "service-card";

        const name = document.createElement("h3");
        name.textContent = order.name;

        const phone = document.createElement("p");
        phone.textContent = "Телефон: " + order.phone;

        const service = document.createElement("p");
        service.textContent = "Услуга: " + order.service;

        const date = document.createElement("p");
        date.textContent = "Дата: " + order.date;

        const deleteBtn = document.createElement("button");
deleteBtn.textContent = "Удалить";

deleteBtn.onclick = function() {
    deleteOrder(index);
};

item.append(name, phone, service, date, deleteBtn);
        list.appendChild(item);
    });
}

function clearOrders() {
    if (confirm("Удалить все заявки?")) {
        localStorage.removeItem("orders");
        showOrders();
    }
}
function deleteOrder(index) {
    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    orders.splice(index, 1);

    localStorage.setItem("orders", JSON.stringify(orders));

    showOrders();
}