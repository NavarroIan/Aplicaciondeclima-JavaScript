//aqui definimos las constantes que vamos a usar para hacer la peticion a la api, como la url base de la api, la api key y la diferencia entre kelvin y celsius
const urlBase = 'https://api.openweathermap.org/data/2.5/weather'
const API_KEY = 'API_KEY' //reemplaza esto con tu propia API key de OpenWeatherMap
const diffKelvin = 273.15

document.getElementById('searchButton').addEventListener('click', () => {
    const city = document.getElementById('cityInput').value;
    if (city) {
        fetchWeather(city) //de esta manera llamamos a la funcion fetchWeather y le pasamos la ciudad que el usuario ingreso, esta funcion se encargara de hacer la peticion a la api y obtener la informacion del clima de esa ciudad
    } else {
        alert('Ingrese una ciudad valida')
    }
})
//esta funcion se encargara de hacer la peticion a la api y obtener la informacion del clima de la ciudad que el usuario ingreso, recibe como parametro la ciudad que el usuario ingreso
function fetchWeather(city) {
    fetch(`${urlBase}?q=${city}&appid=${API_KEY}&lang=es`)
        .then(data => data.json())
        .then(data => showWeatherData(data)) //esta funcion se encargara de mostrar la informacion del clima en el DOM, recibe como parametro la data que obtenemos de la api y la muestra en el DOM
}

function showWeatherData(data){
    const divResponseData = document.getElementById('responseData')
    divResponseData.innerHTML = ''
//aqui obtenemos la informacion que necesitamos de la data que obtenemos de la api, como el nombre de la ciudad, el pais, la temperatura, la humedad, la descripcion del clima y el icono del clima
    const cityName = data.name
    const countryName = data.sys.country
    const temp = data.main.temp
    const humidity = data.main.humidity
    const description = data.weather[0].description
    const icon = data.weather[0].icon
//aqui creamos los elementos html que vamos a mostrar en el DOM, como el nombre de la ciudad, la temperatura, la humedad, la descripcion del clima y el icono del clima
    const cityInfo = document.createElement('h2')
    cityInfo.textContent = `${cityName}, ${countryName}`

    const tempInfo = document.createElement('p')
    tempInfo.textContent = `La temperatura es: ${Math.floor(temp - diffKelvin)}°C`

    const humdityInfo = document.createElement('p')
    humdityInfo.textContent = `La humedad es: ${humidity}%`

    const iconInfo = document.createElement('img')
    iconInfo.src = `https://openweathermap.org/img/wn/${icon}@2x.png`

    const descriptionInfo = document.createElement('p')
    descriptionInfo.textContent = `La descripción meteorologica es ${description}`
//aqui agregamos los elementos html que creamos al DOM, para mostrar la informacion del clima en la pagina
    divResponseData.appendChild(cityInfo)
    divResponseData.appendChild(tempInfo)
    divResponseData.appendChild(humdityInfo)
    divResponseData.appendChild(iconInfo)
    divResponseData.appendChild(descriptionInfo)
}
