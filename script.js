
// Завдання 1. Завантаження мов програмування

const result = document.getElementById("result");

document.getElementById("languages").addEventListener("click", function(event) {
    event.preventDefault();

    fetch("1.txt")
        .then(response => response.json())
        .then(data => {
            result.innerHTML = "<h3>Мови програмування:</h3>";

            const list = document.createElement("ul");

            data.forEach(language => {
                const item = document.createElement("li");
                item.textContent = language;
                list.appendChild(item);
            });

            result.appendChild(list);
        })
        .catch(error => {
            result.textContent = "Помилка завантаження мов: " + error.message;
        });
});


// Завдання 1. Завантаження прізвищ студентів

document.getElementById("students").addEventListener("click", function(event) {
    event.preventDefault();

    fetch("2.txt")
        .then(response => response.json())
        .then(data => {
            result.innerHTML = "<h3>Прізвища студентів:</h3>";

            const list = document.createElement("ul");

            data.forEach(student => {
                const item = document.createElement("li");
                item.textContent = student;
                list.appendChild(item);
            });

            result.appendChild(list);
        })
        .catch(error => {
            result.textContent = "Помилка завантаження студентів: " + error.message;
        });
});

// Завдання 2. Отримання інформації про погоду

const weatherButton = document.getElementById("weatherButton");
const weather = document.getElementById("weather");

// Вставте сюди свій API-ключ
const API_KEY = "16458f0d7e826e6917e96e29db960761";

weatherButton.addEventListener("click", function() {

    const city = "Kyiv";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=uk`;

    weather.textContent = "Завантаження даних про погоду...";

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("Помилка API: " + response.status);
            }
            return response.json();
        })
        .then(data => {

            const temperature = data.main.temp;
            const humidity = data.main.humidity;
            const windSpeed = data.wind.speed;

            weather.innerHTML = `
                <h3>Погода в місті ${data.name}</h3>
                <p>Температура: ${temperature} °C</p>
                <p>Вологість: ${humidity} %</p>
                <p>Швидкість вітру: ${windSpeed} м/с</p>
            `;
        })
        .catch(error => {
            weather.textContent = "Помилка: " + error.message;
        });

});
