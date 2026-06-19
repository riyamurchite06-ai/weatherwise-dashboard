
const apiKey = "b2a3e019852d6439edb61c30646417dc";

document
.getElementById("searchBtn")
.addEventListener("click", getWeather);

async function getWeather(){

    const city = document.getElementById("cityInput").value.trim();

    if(city === ""){
        alert("Please enter a city name");
        return;
    }

    document.getElementById("loader").style.display = "block";

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response = await fetch(url);
        const data = await response.json();

        document.getElementById("loader").style.display = "none";

        if(data.cod != 200){

            document.getElementById("city").innerText =
            "❌ City Not Found";

            return;
        }

        currentTemp = data.main.temp;

        showWeatherTip(data.main.temp);

        document.getElementById("city").innerText =
        `${data.name}, ${data.sys.country}`;

        document.getElementById("temp").innerText =
        `${Math.round(data.main.temp)}°C`;

        document.getElementById("description").innerText =
        data.weather[0].description;

        document.getElementBy

        document.getElementById("weatherIcon").src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

        getForecast(city);

        saveRecent(city);

        getAQI(
    data.coord.lat,
    data.coord.lon
);

        document.getElementById("humidity").innerText =
data.main.humidity + "%";

document.getElementById("wind").innerText =
data.wind.speed + " m/s";

document.getElementById("pressure").innerText =
data.main.pressure + " hPa";

document.getElementById("visibility").innerText =
(data.visibility / 1000) + " km";

document.getElementById("feelsLike").innerText =
Math.round(data.main.feels_like) + "°C";

const sunriseTime =
new Date(data.sys.sunrise * 1000);

const sunsetTime =
new Date(data.sys.sunset * 1000);

document.getElementById("sunrise").innerText =
sunriseTime.toLocaleTimeString();

document.getElementById("sunset").innerText =
sunsetTime.toLocaleTimeString();

document.getElementById("date").innerText =
new Date().toDateString();

    }
    catch(error){
        console.log(error);
        alert("Unable to fetch weather data");
    }

}
document
.getElementById("locationBtn")
.addEventListener("click", getLocation);

function getLocation(){

    if(navigator.geolocation){

        navigator.geolocation.getCurrentPosition(
            successLocation,
            errorLocation
        );

    }else{

        alert("Geolocation not supported");

    }
}


async function successLocation(position){

    const lat =
    position.coords.latitude;

    const lon =
    position.coords.longitude;

    const url =
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

    const response =
    await fetch(url);

    const data =
    await response.json();

    document.getElementById("city").innerText =
    `${data.name}, ${data.sys.country}`;

    document.getElementById("temp").innerText =
    `${Math.round(data.main.temp)}°C`;

    document.getElementById("description").innerText =
    data.weather[0].description;

    document.getElementById("weatherIcon").src =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
}






function errorLocation(){

    alert("Location access denied");

}

async function getForecast(city){

    const forecastUrl =
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;

    const response =
    await fetch(forecastUrl);

    const data =
    await response.json();

    const forecastContainer =
    document.getElementById("forecastContainer");

    forecastContainer.innerHTML = "";

    const dailyForecast =
    data.list.filter(item =>
    item.dt_txt.includes("12:00:00")
    );

    dailyForecast.forEach(day => {

        const date =
        new Date(day.dt_txt);

        const forecastCard =
        `
        <div class="forecast-card">

            <h4>
            ${date.toLocaleDateString("en-US",
            {weekday:"short"})}
            </h4>

            <img src=
            "https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png">

            <p>
            ${Math.round(day.main.temp)}°C
            </p>

            <small>
            ${day.weather[0].description}
            </small>

        </div>
        `;

        forecastContainer.innerHTML += forecastCard;

    });

}

async function getAQI(lat, lon){

    const url =
    `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${apiKey}`;

    const response =
    await fetch(url);

    const data =
    await response.json();

    const aqi =
    data.list[0].main.aqi;

    document.getElementById("aqiValue")
    .innerText = "AQI: " + aqi;

    let text = "";

    switch(aqi){

        case 1:
            text = "Good";
            break;

        case 2:
            text = "Fair";
            break;

        case 3:
            text = "Moderate";
            break;

        case 4:
            text = "Poor";
            break;

        case 5:
            text = "Very Poor";
            break;

    }

    document.getElementById("aqiText")
    .innerText = text;
}

function saveRecent(city){

    let recent =
    JSON.parse(
        localStorage.getItem("recent")
    ) || [];

    if(!recent.includes(city)){
        recent.unshift(city);
    }

    recent = recent.slice(0,5);

    localStorage.setItem(
        "recent",
        JSON.stringify(recent)
    );

    displayRecent();
}

function displayRecent(){

    const container =
    document.getElementById("recentContainer");

    const recent =
    JSON.parse(
        localStorage.getItem("recent")
    ) || [];

    container.innerHTML = "";

    recent.forEach(city=>{

        container.innerHTML +=
        `<div class="city-tag">${city}</div>`;

    });

}

displayRecent();

const themeBtn =
document.getElementById("themeBtn");

if(localStorage.getItem("theme")==="dark"){
    document.body.classList.add("dark");
}

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        localStorage.setItem("theme","dark");
    }
    else{
        localStorage.setItem("theme","light");
    }

});


document.getElementById("city").innerText =
"❌ City Not Found";

function updateClock() {
    const now = new Date();

    document.getElementById("liveTime").innerText =
    now.toLocaleTimeString();
}

setInterval(updateClock, 1000);
updateClock();



document.getElementById("cityInput")
.addEventListener("keypress", function(e){

    if(e.key === "Enter"){
        getWeather();
    }

});


function showWeatherTip(temp){

    let tip="";

    if(temp >= 35){
        tip =
        "🌞 Very hot day. Drink plenty of water.";
    }
    else if(temp >= 25){
        tip =
        "😎 Pleasant weather. Enjoy outdoors.";
    }
    else if(temp >= 15){
        tip =
        "🧥 Carry a light jacket.";
    }
    else{
        tip =
        "❄️ Cold weather. Wear warm clothes.";
    }

    document.getElementById("weatherTip")
    .innerText = tip;
}


let currentTemp = 0;

function displayTemp(temp){
    document.getElementById("temp")
    .innerText = Math.round(temp) + "°";
}

document.getElementById("celsiusBtn")
.addEventListener("click",()=>{

    displayTemp(currentTemp);

});

document.getElementById("fahrenheitBtn")
.addEventListener("click",()=>{

    let fahrenheit =
    (currentTemp * 9/5) + 32;

    displayTemp(fahrenheit);

});