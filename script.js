// Variables

var weatherBtn = document.getElementById("checkWeather");
var weatherCont = document.getElementById("weatherCont");
var whichCity;
var apiUrl;

var clickSpeedBtn = document.getElementById("clickSpeedButton");
var timerDisplayNum = document.getElementById("timerDisplay");

// Canvas setup
let cnv = document.getElementById("whiteBoard");
let ctx = cnv.getContext("2d");
cnv.width = 500;
cnv.height = 400;

// Arrays

var weatherImgList = [
  `img/clouds.jpg`,
  `img/rain.jpg`,
  `img/snow.jpg`,
  `img/sun.jpg`,
];

// Event listeners
weatherBtn.addEventListener("click", whatsTheWeather);
// clickSpeedBtn.addEventListener("click", testClickSpeed);

// Functions

// Random integer
function randomInt(low, high) {
  return Math.floor(Math.random() * (high - low) + low);
}

// Weather widget function
function whatsTheWeather() {
  weatherBtn.innerHTML = "Check the weather again?";

  whichCity = prompt(
    "Enter the city you want to check the weather for. (CASE SENSITIVE)"
  );

  // Weather API

  apiUrl = `https://api.weatherapi.com/v1/current.json?q=${whichCity}&key=8ac8c93a6deb489ea3431141260602`;

  fetch(apiUrl)
    .then((response) => {
      // Checks if the request was successful
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      console.log(data);
      displayWeatherData(data);
    })
    .catch((error) => {
      // Handles any errors during the fetch operation
      console.error("Error fetching weather data:", error);
    });
}

// display to widget page
function displayWeatherData(data) {
  var locationName = data.location.name;
  var temperature = data.current.temp_c;
  var condition = data.current.condition.text;

  weatherCont.innerHTML = ` `;
  weatherCont.innerHTML += `<p>Location: ${locationName}`;
  weatherCont.innerHTML += `<p>Current Temp: ${temperature}°C`;
  weatherCont.innerHTML += `<p>Condition: ${condition}`;

  console.log(`Location: ${locationName}`);
  console.log(`Temperature: ${temperature}°C`);
  console.log(`Condition: ${condition}`);
}

// Click Speed functions

// Canvas things
