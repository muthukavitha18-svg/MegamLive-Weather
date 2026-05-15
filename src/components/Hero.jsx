import { useState } from "react"
import axios from "axios"
import DetailsCard from "./detailscard"


function Hero(){

        const [reportin,setreportin]=useState("")
        const [cityname,setcityname]=useState("")
        const [country,setcountry]=useState("")
        const [weather,setweather]=useState("")
        const [temper,settemper]=useState("")
        const [humidity,sethumidity]=useState("")
        const [feels,setfeels]=useState("")
        const [tempmin,settempmin]=useState("")
        const [tempmax,settempmax]=useState("")
        const [visibility,setvisibility]=useState("")
        const [sunrise,setsunrise]=useState("")
        const [pressure,setpressure]=useState("")
        const [sunset,setsunset]=useState("")
        const [wind,setwind]=useState("")
        const [desc,setdesc]=useState("")
        const [err,seterr]=useState("")
       
        function handlechange(evt){
                setreportin(evt.target.value)
        }

        function reset(){
            setweather("")
            settemper("")
            settempmin("")
            settempmax("")
            setdesc("")
            setcityname("")
            setcountry("")
            setfeels("")
            sethumidity("")
            setvisibility("")
            setpressure("")
            setwind("")
            setsunrise("")
            setsunset("")
        }

        function getreport(){

            var weatherreport=axios(`https://api.openweathermap.org/data/2.5/weather?q=${reportin}&appid=dea050462b3322515426fe7f542b11c0&units=metric`)
           
            weatherreport.then(function(reporting)
        {
            setweather(reporting.data.weather[0].main)
            settemper(reporting.data.main.temp)
            settempmin(reporting.data.main.temp_min)
            settempmax(reporting.data.main.temp_max)
            setdesc(reporting.data.weather[0].description)
            setcityname(reporting.data.name)
            setcountry(reporting.data.sys.country)
            setfeels(reporting.data.main.feels_like)
            sethumidity(reporting.data.main.humidity)
            setvisibility(reporting.data.visibility)
            setpressure(reporting.data.main.pressure)
            setwind(reporting.data.wind.speed)
            setsunrise(reporting.data.sys.sunrise)
            setsunset(reporting.data.sys.sunset)
            setreportin("")
            seterr("")
            
        }).catch(function(errmsg)
    {
        if(reportin==="")
        {
           seterr("⚠️ Please enter the city name.") 
           reset()
        }
        else{
            seterr("⚠️ City not found. Please check the name.")
            reset()
           
            }
        
    })    
        }

        function formatTime(timestamp) {
            return new Date(timestamp * 1000).toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
            })
        }

        const detailItems =
            (weather === "")
                ? []
                : [
                      {
                          icon: "🌡️",
                          caption: "Feels Like",
                          result: `${Math.round(feels)}°C`,
                      },
                      {
                          icon: "💧",
                          caption: "Humidity",
                          result: `${humidity}%`,
                      },
                      {
                          icon: "💨",
                          caption: "Wind",
                          result: `${wind}m/s`,
                      },
                      {
                          icon: "⬆️",
                          caption: "Min / Max",
                          result: `${Math.round(tempmin)}°/${Math.round(tempmax)}°`,
                      },
                      {
                          icon: "⏲️",
                          caption: "Pressure",
                          result: `${pressure} hPa`,
                      },
                      {
                          icon: "👁️",
                          caption: "Visibility",
                          result: `${(visibility / 1000).toFixed(1)} km`,
                      },
                      {
                          icon: "🌞",
                          caption: "Sunrise",
                          result: formatTime(sunrise),
                      },
                      {
                          icon: "🌤️",
                          caption: "Sunset",
                          result: formatTime(sunset),
                      },
                  ]

    return(
        <>
        <div className="search">
          <div className="search-block1">
         <input value={reportin}onChange={handlechange}type="text" placeholder="Enter city Name..." />
        <button onClick={getreport}>search</button>
        </div> 
        <div>
            {err ?  <div className="error-box">
                    <p>{err}</p></div> 
                    :  null }
        </div>
        <div className={"search-main" + (weather === "" ? " search-main--empty" : " search-main--has-results")}>
            {weather === "" ?
            <p className="search-para">Search for a city to see the weather report</p>
            :  <div>
                <div className="titlecard">
                    <h1>{cityname}, {country}</h1>
                    <p className="details-card-caption"> {new Date().toLocaleDateString('en-US', {
                         weekday: 'long',
                         day: 'numeric',
                         month: 'long'
                     })}</p>
                    <p className="titlecard-temp">{Math.round(temper)}°</p>
                    <p className="titlecard-desc">{desc}</p>
                </div>
                <div className="details-block">
                    {detailItems.map((item) => (
                        <DetailsCard
                            key={item.caption}
                            icon={item.icon}
                            caption={item.caption}
                            result={item.result}
                        />
                    ))}
                </div>
             </div>
        }
       </div>
            
        </div>
        
        </>
    )
}

export default Hero