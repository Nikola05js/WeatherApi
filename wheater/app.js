const weatherCodeMap = {
    0: ["Clear Sky", "sun.png"],
    1: ["Mainly Clear", "sun.png"],
    2: ["Partly Cloudy", "cloudy.png"],
    3: ["Overcast", "overcast.png"],
    45: ["Fog", "fog.png"],
    48: ["Depositing Rime Fog", "fog.png"],
    51: ["Light Drizzle", "rain.png"],
    53: ["Moderate Drizzle", "rain.png"],
    55: ["Dense Drizzle", "rain.png"],
    56: ["Light Freezing Drizzle", "rain.png"],
    57: ["Dense Freezing Drizzle", "rain.png"],
    61: ["Slight Rain", "rain.png"],
    63: ["Moderate Rain", "rain.png"],
    65: ["Heavy Rain", "rain.png"],
    66: ["Light Freezing Rain", "rain.png"],
    67: ["Dense Freezing Rain", "rain.png"],
    71: ["Light Snow", "snow.png"],
    73: ["Moderate Snow", "snow.png"],
    75: ["Heavy Snow", "snow.png"],
    77: ["Snow Grains", "snow.png"],
    80: ["Slight Rain Showers", "rain.png"],
    81: ["Moderate Rain Showers", "rain.png"],
    82: ["Violent Rain Showers", "rain.png"],
    85: ["Slight Snow Showers", "snow.png"],
    86: ["Heavy Snow Showers", "snow.png"],
    95: ["Thunderstorm", "thunderstorm.png"],
    96: ["Thunderstorm With Slight Hail", "thunderstorm.png"],
    99: ["Thunderstorm With Heavy Hail", "thunderstorm.png"]
};

const cityInput = document.getElementById("city-input");
const searchButton = document.getElementById("search-button");

searchButton.addEventListener("click", getWeather);

async function getWeather() {
    const city = cityInput.value.trim();
    // const allCitiesUrl = await fetch(`https://api.liteapi.travel/v3.0/data/cities`)
    // const allCities = await allCitiesUrl.json();

    // console.log(allCities);
    
    if(city.length === 0){
        return alert("Please type an existing city")
    }

    const getUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}`;
    const geoResponse = await fetch(getUrl);
    const geoData = await geoResponse.json();

    const latitude = geoData.results[0].latitude;
    const longitude = geoData.results[0].longitude;
    const country = geoData.results[0].country;

    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
    const weatherResponse = await fetch(weatherUrl);
    const weatherData = await weatherResponse.json()


    const tempereture = weatherData.current_weather.temperature;
    const weatherCode = weatherData.current_weather.weathercode;
    const windSpeed = weatherData.current_weather.windspeed;

    const [weatherCondition, weatherImage] = weatherCodeMap[weatherCode];

    if(country && city != country){
        document.getElementById("city").innerText = `${city}, ${country}`;
    }
    else{
        document.getElementById("city").innerText = city;
    }

    document.getElementById("weather-image").src = `/pics/${weatherImage}`;
    document.getElementById("temperature").innerText = tempereture;
    document.getElementById("condition").innerText = weatherCondition;
    document.getElementById("wind-speed").innerText = windSpeed;

}

