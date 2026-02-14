const btn = document.querySelector("button");
const inp = document.querySelector("input");
const cityName = document.querySelector(".city");
const tempval = document.querySelector(".temp-value");
const condition = document.querySelector(".weather-condition");
const humidityVal = document.querySelector(".label");
const Windvalue = document.querySelector(".value");
const Icons = document.querySelector(".weather-icon img");

const API_KEY = "be5c26a3e798984c7df4f442f91e74e5";

btn.addEventListener("click", function(){
    let city = inp.value;
    if(city == ""){
        alert("Please enter your city name");
        return;
    }

    
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=be5c26a3e798984c7df4f442f91e74e5&units=metric`;
    fetch(url)    
    .then((res) =>{
        if(!res.ok){
            throw new Error("City not found");
        }
        return res.json();
    })
    .then((data) =>{
        
        cityName.innerText = data.name;
        tempval.innerText = Math.round(data.main.temp);
        condition.innerText = data.weather[0].description;
        humidityVal.innerText = data.main.humidity + "%";
        Windvalue.innerText = data.wind.speed + " km/h";

        const iconCode = data.weather[0].icon;
        Icons.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
        
    })
    .catch((e)=>{
        alert("Invalid city name");
        console.log(e);

    });
    

    
    inp.value = "";
})






