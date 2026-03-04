const inputBox = document.querySelector('.search-bar input');       // Campo de entrada de texto
const searchBtn = document.querySelector('.search-bar button');    // Botón de búsqueda
const weatherIcon = document.querySelector('.weather-icon');      // Icono del clima
const weather = document.querySelector('.weather');               // Contenedor de resultados
const errorMessage = document.querySelector('.error');             // Contenedor de errores 

async function changeWeatherIcon(city) {
    try{
    const apiKey = '72407bd955d00a0a3be8941d7dfb0fdf';
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(apiUrl);

    if (!response.ok) {
        throw new Error('ciudad no encontrada');
    }

    const data = await response.json();

    console.log(data);

    updateWeatherUI(data);

    } catch(error) {
        console.error(error.message);
        weather.style.display = 'none';
        errorMessage.style.display = 'block';
    }
}

function updateWeatherUI(data) {
    document.querySelector('.temp').innerHTML = `${Math.round(data.main.temp)}&deg;C`;
    document.querySelector('.city').innerHTML = data.name;
    document.querySelector('.humidity').innerHTML = `${data.main.humidity}%`;
    document.querySelector('.wind').innerHTML = `${(data.wind.speed * 3.6).toFixed(1)} km/h`

    const weatherIcons = {
        Clear: 'img/Clear.png',
        Snow: 'img/Snow.png',
        Rain: 'img/Rain.png',
        Clouds: 'img/Clouds.png',
    }

    weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    weather.style.display = 'block';
    errorMessage.style.display = 'none';
}

searchBtn.addEventListener('click', () => {
    changeWeatherIcon(inputBox.value);
});

window.onload = () => {
    changeWeatherIcon('Medellin');
}