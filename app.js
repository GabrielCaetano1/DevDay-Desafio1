const searchCity = document.getElementById("search")
const weather = document.getElementById("weather");

searchBtn.addEventListener("click", () => {
    const city = document.getElementById("cidadeInpt").value.trim();
    if (!city) {
        weather.innerHTML = "Por favor digite o nome de uma cidade!";
        return;
    }

    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=pt&format=json`;
    fetch(geoUrl)
        .then(response => response.json())
        .then(geoData => {
            if (!geoData.results || geoData.results.length === 0) {
                weather.innerHTML = "⚠️Cidade não encontrada!";
                return;
            }

            const {latitude, longitude, name, country} = geoData.results[0];

            const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
            return fetch(weatherUrl)
                .then(response => response.json())
                .then(weatherData => {
                    const temp = weatherData.current_weather.temperature;
                    const wind = weatherData.current_weather.windspeed;

                    weather.innerHTML = `
                    📍${name}, ${country} <br>
                    🌡️Temperatura: ${temp}°C <br>
                    💨Vento: ${wind}km/h
                    `;
                });
        })
        .catch(err => {
            console.error(err);
            weather.innerHTML = "Erro ao buscar o clima!";
        });
})