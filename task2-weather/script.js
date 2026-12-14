// تطبيق الطقس - الاسبوع 10 (fetch + localStorage)
// استخدمت موقع open-meteo لانه ما بحتاج API key

const form = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const recentList = document.getElementById("recent-list");
const clearBtn = document.getElementById("clear-history");
const statusBox = document.getElementById("status");
const card = document.getElementById("weather-card");

// حالة الطقس حسب الكود
function getDesc(code) {
  if (code == 0) return "صافي";
  if (code <= 3) return "غائم جزئيا";
  if (code <= 48) return "ضباب";
  if (code <= 67) return "مطر";
  if (code <= 77) return "ثلج";
  if (code <= 82) return "زخات مطر";
  return "عاصفة رعدية";
}

function getIcon(code) {
  if (code == 0) return "☀️";
  if (code <= 3) return "⛅";
  if (code <= 67) return "🌧️";
  if (code <= 77) return "❄️";
  return "⛈️";
}

// ---- localStorage ----
function getCities() {
  let data = localStorage.getItem("cities");
  if (data == null) return [];
  return JSON.parse(data);
}

function saveCity(city) {
  let cities = getCities();
  if (cities.indexOf(city) == -1) {
    cities.unshift(city);
  }
  if (cities.length > 5) {
    cities.pop();
  }
  localStorage.setItem("cities", JSON.stringify(cities));
  showCities();
}

function showCities() {
  let cities = getCities();
  recentList.innerHTML = "";

  if (cities.length == 0) {
    recentList.innerHTML = "<span class='muted'>لا يوجد</span>";
    clearBtn.classList.add("hidden");
    return;
  }

  cities.forEach(function (city) {
    let btn = document.createElement("button");
    btn.className = "chip";
    btn.textContent = city;
    btn.onclick = function () {
      cityInput.value = city;
      getWeather(city);
    };
    recentList.appendChild(btn);
  });
  clearBtn.classList.remove("hidden");
}

clearBtn.addEventListener("click", function () {
  localStorage.removeItem("cities");
  showCities();
});

// ---- جلب الطقس ----
async function getWeather(city) {
  card.classList.add("hidden");
  statusBox.className = "status";
  statusBox.textContent = "جاري التحميل...";

  try {
    let res = await fetch("https://geocoding-api.open-meteo.com/v1/search?name=" + city + "&count=1");
    let data = await res.json();

    if (!data.results) {
      statusBox.className = "status error";
      statusBox.textContent = "المدينة غير موجودة";
      return;
    }

    let place = data.results[0];
    let url = "https://api.open-meteo.com/v1/forecast?latitude=" + place.latitude +
      "&longitude=" + place.longitude +
      "&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m";

    let res2 = await fetch(url);
    let weather = await res2.json();
    let w = weather.current;

    document.getElementById("city-name").textContent = place.name + ", " + place.country;
    document.getElementById("local-time").textContent = w.time.replace("T", " ");
    document.getElementById("weather-icon").textContent = getIcon(w.weather_code);
    document.getElementById("temperature").textContent = Math.round(w.temperature_2m) + "°C";
    document.getElementById("description").textContent = getDesc(w.weather_code);
    document.getElementById("feels-like").textContent = Math.round(w.apparent_temperature) + "°C";
    document.getElementById("humidity").textContent = w.relative_humidity_2m + "%";
    document.getElementById("wind").textContent = w.wind_speed_10m + " km/h";

    statusBox.className = "status hidden";
    card.classList.remove("hidden");
    saveCity(city);
  } catch (error) {
    statusBox.className = "status error";
    statusBox.textContent = "صار خطأ، تأكد من الانترنت";
    console.log(error);
  }
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  let city = cityInput.value.trim();
  if (city == "") {
    alert("اكتب اسم المدينة");
    return;
  }
  getWeather(city);
});

showCities();
