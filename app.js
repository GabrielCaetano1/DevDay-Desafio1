const latitude = -23.5505;
const longitude = -46.6333;

const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

fetch(apiUrl)
    .then(respose => respose.json())
    .then(data => {

        const temperatura = data.current_weather.temperature;
        const vento = data.current_weather.windspeed;

        document.getElementById('weather').innerHTML = `
        🌡️ Temperatura: ${temperatura}°C <br>
        💨 Vento: ${vento}km/h`;
    })
    .catch(error => {
        console.error("Erro ao buscar dados do clima:", error);
    });
