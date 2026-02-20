async function fetchWeatherData(city){
   let response =` await fetch(http://api.openweathermap.org/data/2.5/weather?q=${city}&lang=en&units=metric&appid=82dca606c1f8856b854704240fe36118)`

      let weatherData = await response.json()
   
   return weatherData
}



let form = document.querySelector('form')

form.addEventListener('submit',async(e)=>{
    
    e.preventDefault()
    let cityName = document.querySelector('#city-input').value
    console.log(cityName);
    
   let weather = await fetchWeatherData(cityName)
  console.log(weather);
 let divTag = document.createElement('div');
   divTag.setAttribute('id', 'weather-data')

   divTag.innerHTML = `<div class="icon">
          <img src="http://openweathermap.org/img/wn/${weather.weather[0].icon}.png" alt="Weather Icon">
        </div>
        <div class="temperature">${weather.main.temp}</div>
        <div class="description">${weather.weather[0].description
}</div>
        <div class="details">
          <div>Feels like:${weather.main.feels_like
}°C</div>
                <div>Humidity: ${weather.main.humidity
}%</div>
                <div>Wind speed: ${weather.wind.speed}m/s</div>
        </div>`

        let container = document.querySelector('.container')
        container.append(divTag)
 
})