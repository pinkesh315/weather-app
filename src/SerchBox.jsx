import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { useState } from "react";

export default function serchBox({updateInfo}) {
const [city, setCity] = useState("");
const [error, setError] = useState(false);

    const API_URL = "http://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "bbd8a33b70341adcef9fd5cc30d2b7e2";

    let getWeatherInfo = async () => {
     try {
         let respons =  await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
      let jsonRespon = await respons.json();

      let result = {
        city: city,
        temp: jsonRespon.main.temp,
        tempMin: jsonRespon.main.temp_min,
        tempMax: jsonRespon.main.temp_max,
        humidity: jsonRespon.main.humidity,
        feelsLike: jsonRespon.main.feels_like,
        weather: jsonRespon.weather[0].description
      }
      console.log(result);
      return result;
     } catch(err) {
throw err;
     }
    }

let handelInpChange = (event) => {
setCity(event.target.value)
}

let handelSubmit = async (event) => {
   try {
     event.preventDefault();
    console.log(city);
    setCity("");
    setError(false);
   let newInfo = await getWeatherInfo();
   updateInfo(newInfo);
   } catch(err) {
    setError(true)
   }
}


    return ( <div style={{textAlign: "center", marginBottom: "20px"}}>  
        <form onSubmit={handelSubmit}>
      <TextField id="City" label="City" variant="outlined" required value={city} onChange={handelInpChange}/>
      <br /><br />
      <Button variant="contained" size="medium" type='submit'>
          Search
        </Button>
{error && <p style={{color: "red", backgroundColor: "ActiveCaption"}}>no such place exists</p>}
</form>
    </div> )
}


// export default function SerchBox({updateInfo}) {
//   const [city, setCity] = useState("");

//   const API_URL = "http://api.openweathermap.org/data/2.5/weather";
//   const API_KEY = "bbd8a33b70341adcef9fd5cc30d2b7e2";
  
//   let getWeatherInfo = async () => {
//     let respons = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
//     let jsonRespon = await respons.json();

//     let result = {
//         city: city,
//         temp: jsonRespon.main.temp,
//         tempMin: jsonRespon.main.temp_min,
//         tempMax: jsonRespon.main.temp_max,
//         humidity: jsonRespon.main.humidity,
//         feelsLike: jsonRespon.main.feels_like,
//         weather: jsonRespon.weather[0].description
//       }
//        return result;

//   }

//   let handelSubmit = async (event) => {
//     event.preventDefault();
//     setCity("");
//    let newInfo = await getWeatherInfo();
//    updateInfo(newInfo);
//   }

//   let handelInpChange = (event) => {
//     setCity(event.target.value)
//   }



//   return ( <div style={{textAlign: "center", marginBottom: "20px"}}>
// <form onSubmit={handelSubmit}>
//        <TextField id="City" label="City" variant="outlined" required value={city} onChange={handelInpChange}/>
//        <br /><br />
//        <Button variant="contained" size="medium" type='submit'>
//           Search
//         </Button>
//  {/* {error && <p style={{color: "red", backgroundColor: "ActiveCaption"}}>no such place exists</p>} */}
//  </form>
//   </div> )
// }