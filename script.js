document.getElementById('search-btn').addEventListener('click', updateWeather);
document.getElementById('city-input').addEventListener('keypress', function(e) {
    if (e.key === 'key' || e.keyCode === 13) {
        updateWeather();
    }
});

function updateWeather() {
    const cityInput = document.getElementById('city-input').value.trim();
    
    if (cityInput === "") {
        alert("Iltimos, shahar yoki viloyat nomini kiriting!");
        return;
    }

    // Shahar nomini birinchi harfini katta qilish
    const formattedCity = cityInput.charAt(0).toUpperCase() + cityInput.slice(1);
    
    // Yandex kabi ko'p ma'lumotlarni simulyatsiya qilish (Tasodifiy sonlar)
    const randomTemp = Math.floor(Math.random() * (40 - 15) + 15); 
    const randomHumidity = Math.floor(Math.random() * (80 - 30) + 30);
    const randomWind = (Math.random() * (8 - 1) + 1).toFixed(1);
    const randomPressure = Math.floor(Math.random() * (765 - 750) + 750);
    const randomUV = Math.floor(Math.random() * 10 + 1);

    // Ekrandagi ma'lumotlarni o'zgartirish
    document.getElementById('city-name').innerText = `${formattedCity}, UZ`;
    document.getElementById('temperature').innerText = `+${randomTemp}°C`;
    document.getElementById('humidity').innerText = `${randomHumidity}%`;
    document.getElementById('wind-speed').innerText = `${randomWind} m/s`;
    document.getElementById('pressure').innerText = `${randomPressure} mm sim. ust.`;
    document.getElementById('uv-index').innerText = `${randomUV} (Me'yor)`;

    // Bugungi sanani yangilash
    const options = { weekday: 'long', month: 'long', day: 'numeric' };
    const today  = new Date();
    document.getElementById('current-date').innerText = today.toLocaleDateString("uz-UZ", options);
}

// Birinchi marta yuklanganda sanani to'g'rilash
window.onload = function() {
    const options = { weekday: 'long', month: 'long', day: 'numeric' };
    const today  = new Date();
    document.getElementById('current-date').innerText = today.toLocaleDateString("uz-UZ", options);
}