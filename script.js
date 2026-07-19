const apiKey = "2b276373471b331c387778f6b017fad3";

async function getWeather(){

    const city = document.getElementById("city").value;

    if(city===""){
        alert("Enter city name");
        return;
    }

    const url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response = await fetch(url); //take details from api get req 
        const data = await response.json();//convert response to json 

        if(data.cod!="200"){//check city exist 
            document.getElementById("result").innerHTML="<h3>City Not Found</h3>";
            return;
        }

        document.getElementById("result").innerHTML=`
            <h2 class="city">${data.name}, ${data.sys.country}</h2>

            <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">

            <div class="temp">${Math.round(data.main.temp)}°C</div>

            <div class="weather">${data.weather[0].main}</div>

            <div class="extra">
                💧 Humidity: ${data.main.humidity}% <br>
                🌬 Wind: ${data.wind.speed} m/s <br>
                🌡 Feels Like: ${Math.round(data.main.feels_like)}°C
            </div>
        `;

    }
    catch(error){
        console.log(error);
    }
}