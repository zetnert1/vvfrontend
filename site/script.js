// script.js

// Кнопка, которая показывает и скрывает блок
function initToggle(buttonId, blockId, showText, hideText) {
    const button = document.getElementById(buttonId);
    const block = document.getElementById(blockId);

    if (!button) {
        return;
    }

    button.addEventListener("click", () => {
        const isHidden = block.classList.toggle("hidden");
        button.textContent = isHidden ? showText : hideText;
    });
}

// Приветствие на главной странице
function initGreeting() {
    const button = document.getElementById("greeting-button");

    if (!button) {
        return;
    }

    button.addEventListener("click", () => {
        alert("Привет! Добро пожаловать на мой сайт!");
    });
}

// Добавление нового друга в список
function initFriends() {
    const addButton = document.getElementById("add-friend-button");
    const friendForm = document.getElementById("friend-form");
    const input = document.getElementById("friend-name");
    const confirmButton = document.getElementById("friend-confirm");
    const list = document.getElementById("friends-list");
    const count = document.getElementById("friends-count");

    if (!addButton) {
        return;
    }

    addButton.addEventListener("click", () => {
        friendForm.classList.toggle("hidden");
    });

    confirmButton.addEventListener("click", () => {
        const name = input.value.trim();

        if (name === "") {
            alert("Введите имя друга");
            return;
        }

        const item = document.createElement("li");
        item.textContent = name;
        list.appendChild(item);

        count.textContent = list.children.length;
        input.value = "";
        friendForm.classList.add("hidden");
    });
}

// Галерея: клик по миниатюре меняет основное фото
function initGallery() {
    const mainImage = document.getElementById("gallery-main");
    const thumbs = document.querySelectorAll(".gallery-thumbs img");

    thumbs.forEach((thumb) => {
        thumb.addEventListener("click", () => {
            mainImage.src = thumb.src;
        });
    });
}

// Выводит ошибку под полем и возвращает, прошло ли поле проверку
function checkField(errorId, isCorrect, message) {
    document.getElementById(errorId).textContent = isCorrect ? "" : message;
    return isCorrect;
}

// Проверка формы обратной связи
function initFeedbackForm() {
    const form = document.getElementById("feedback-form");

    if (!form) {
        return;
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("feedback-name").value.trim();
        const email = document.getElementById("feedback-email").value.trim();
        const subject = document.getElementById("feedback-subject").value.trim();
        const message = document.getElementById("feedback-message").value.trim();
        const agree = document.getElementById("feedback-agree").checked;
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const results = [
            checkField("feedback-name-error", name.length >= 2, "Введите имя (не менее 2 символов)"),
            checkField("feedback-email-error", emailPattern.test(email), "Введите email в формате example@mail.ru"),
            checkField("feedback-subject-error", subject.length >= 3, "Введите тему (не менее 3 символов)"),
            checkField("feedback-message-error", message.length >= 10, "Введите сообщение (не менее 10 символов)"),
            checkField("feedback-agree-error", agree, "Нужно согласие на обработку персональных данных")
        ];

        if (results.includes(false)) {
            return;
        }

        alert("Сообщение отправлено!");
        form.reset();
    });

    form.addEventListener("reset", () => {
        form.querySelectorAll(".error").forEach((error) => {
            error.textContent = "";
        });
    });
}

// Слайдер с фотографиями друзей
function initSlider() {
    const image = document.getElementById("slider-image");

    if (!image) {
        return;
    }

    const images = ["images/ladygaga.jpg", "images/mitski.jpg", "images/bjork.jpg"];
    let current = 0;

    function showImage(step) {
        current = (current + step + images.length) % images.length;
        image.src = images[current];
    }

    document.getElementById("slider-prev").addEventListener("click", () => showImage(-1));
    document.getElementById("slider-next").addEventListener("click", () => showImage(1));
}

// Часы в подвале, обновляются каждую секунду
function initClock() {
    const clock = document.getElementById("clock");

    function updateClock() {
        clock.textContent = new Date().toLocaleTimeString("ru-RU");
    }

    updateClock();
    setInterval(updateClock, 1000);
}

// Переключение темы, выбор сохраняется в localStorage
function initTheme() {
    const button = document.getElementById("theme-button");

    if (localStorage.getItem("theme") === "light") {
        document.body.classList.add("light-theme");
        button.textContent = "Тёмная тема";
    }

    button.addEventListener("click", () => {
        const isLight = document.body.classList.toggle("light-theme");
        button.textContent = isLight ? "Тёмная тема" : "Светлая тема";
        localStorage.setItem("theme", isLight ? "light" : "dark");
    });
}

// To-Do список: добавление, удаление и отметка о выполнении
function initTodo() {
    const input = document.getElementById("todo-input");
    const list = document.getElementById("todo-list");

    if (!list) {
        return;
    }

    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    // Сохраняет задачи и заново выводит список
    function renderTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
        list.innerHTML = "";

        tasks.forEach((task, index) => {
            const item = document.createElement("li");

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = task.done;
            checkbox.addEventListener("change", () => {
                task.done = checkbox.checked;
                renderTasks();
            });

            const text = document.createElement("span");
            text.textContent = task.text;
            if (task.done) {
                text.classList.add("done");
            }

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Удалить";
            deleteButton.addEventListener("click", () => {
                tasks.splice(index, 1);
                renderTasks();
            });

            item.append(checkbox, text, deleteButton);
            list.appendChild(item);
        });
    }

    document.getElementById("todo-add").addEventListener("click", () => {
        const text = input.value.trim();

        if (text === "") {
            alert("Введите задачу");
            return;
        }

        tasks.push({ text: text, done: false });
        input.value = "";
        renderTasks();
    });

    renderTasks();
}

// Карта: клик ставит или перемещает метку и показывает координаты
function initMap() {
    const map = document.getElementById("map");
    const marker = document.getElementById("map-marker");
    const coords = document.getElementById("map-coords");

    if (!map) {
        return;
    }

    map.addEventListener("click", (event) => {
        marker.classList.remove("hidden");
        marker.style.left = event.offsetX + "px";
        marker.style.top = event.offsetY + "px";
        coords.textContent = `Координаты метки: X = ${event.offsetX}, Y = ${event.offsetY}`;
    });
}

// Поиск студента по фамилии
function initSearch() {
    const input = document.getElementById("student-search");

    if (!input) {
        return;
    }

    input.addEventListener("input", () => {
        const query = input.value.trim().toLowerCase();

        document.querySelectorAll("#students-table tbody tr").forEach((row) => {
            const surname = row.cells[1].textContent.toLowerCase();
            row.style.display = surname.includes(query) ? "" : "none";
        });
    });
}

// Появление блоков при прокрутке через Intersection Observer
function initScrollAnimation() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll("main section").forEach((section) => {
        section.classList.add("reveal");
        observer.observe(section);
    });
}

initGreeting();
initToggle("bio-button", "bio-details", "Показать подробности", "Скрыть подробности");
initToggle("schedule-button", "schedule-table", "Показать расписание", "Скрыть расписание");
initFriends();
initGallery();
initFeedbackForm();
initSlider();
initClock();
initTheme();
initTodo();
initMap();
initSearch();
initScrollAnimation();