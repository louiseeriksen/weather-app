//Update the day and time

function changeTime(now) {
  let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  let timeDay = document.querySelector(".timeDay");
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let day = days[now.getDay()];

  if (minutes < 10) {
    minutes = `0${minutes}`;
  }

  if (hours < 10) {
    hours = `0${hours}`;
  }

  timeDay.innerHTML = `${day} ${hours}:${minutes}`;
}

// Change the HTML when searching for a city
function axiosCity(response) {
  let h1 = document.querySelector("h1");
  h1.innerHTML = response.data.city;
  let temperature = document.querySelector("#degrees");
  temperature.innerHTML = Math.round(response.data.temperature.current);
  console.log(response.data);
}

function changeCity() {
  let unit = `metric`;
  let apiKey = `033479d334coa33b0517ta6857d46eaf`;
  let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}&unit=${unit}`;
  axios.get(apiUrl).then(axiosCity);
}

function findCity(event) {
  event.preventDefault();
  let cityInput = document.querySelector("#city-input");
  city = cityInput.value;
  changeCity();
}

let form = document.querySelector("#city-form");
form.addEventListener("submit", findCity);
changeTime(new Date());
