// async function getWeather(){

// let city=document.getElementById("city").value;

// let apiKey="ba494d906474c3cb286afc3a997ff4f2";

// let url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

// let response=await fetch(url);

// let data=await response.json();

// document.getElementById("result").innerHTML=
// `
// Temperature: ${data.main.temp} °C <br>
// Weather: ${data.weather[0].description}
// `;
// }
async function getWeather(){

let city=document.getElementById("city").value.trim();

let apiKey="ba494d906474c3cb286afc3a997ff4f2";

let url=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

try{

let response=await fetch(url);

let data=await response.json();

if(data.cod===200){

let icon=data.weather[0].icon;

document.getElementById("result").innerHTML=
`
<h2>${data.name}</h2>
<img src="https://openweathermap.org/img/wn/${icon}@2x.png">
<p>Temperature: ${data.main.temp} °C</p>
<p>Weather: ${data.weather[0].description}</p>
<p>Humidity: ${data.main.humidity}%</p>
`;

}

else{

document.getElementById("result").innerHTML="❌ City not found";

}

}

catch(error){

document.getElementById("result").innerHTML="⚠ Error fetching weather data";

}

}