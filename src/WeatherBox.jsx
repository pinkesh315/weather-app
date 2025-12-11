import { useState } from 'react'
import SerchBox from './SerchBox.jsx'
import InfoBox from './infoBox.jsx'

export default function Weather() {
const [weatherinfo, setWeatherInfo] = useState({
    city: "indore",
feelsLike: 24.53,
humidity: 33,
temp: 25.1,
tempMax: 25.1,
tempMin: 25.1,
weather: "clear sky"
})

let updateInfo = (newInfo) => {
setWeatherInfo(newInfo);
}

   return ( <div>
    <h3 style={{textAlign: "center"}}>Created by PUSHPENDRA KOSHTA &#x2764;&#xFE0F;</h3>
    <SerchBox updateInfo={updateInfo}  />
    <InfoBox info={weatherinfo} />

   </div> )
}