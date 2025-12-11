import { useState, useEffect } from "react"

export default function getJoke() {

  // const URL =  "https://official-joke-api.appspot.com/random_joke";
  const URL = "https://api.weatherstack.com";
  // API_URL "http://api.openweathermap.org/data/2.5/forecast?id=524901&appid={bbd8a33b70341adcef9fd5cc30d2b7e2}";

  const [joke, setJoke] = useState({});

  const getNewJoke = async () => {
    let res = await fetch(URL);
    let jsonRespon = await res.json();
    console.log(jsonRespon);
    setJoke({setup: jsonRespon.setup, punchline: jsonRespon.punchline});

  }

  useEffect(() => {
    const getNewJoke = async () => {
    let res = await fetch(URL);
    let jsonRespon = await res.json();
    console.log(jsonRespon);
    setJoke({setup: jsonRespon.setup, punchline: jsonRespon.punchline});

  }
  getNewJoke();
  }, []);

    return ( <div>
        <h1>Jokes </h1>
        <h3> {joke.setup} </h3>
        <h3> {joke.punchline} </h3>
        <button onClick={getNewJoke}>Get Joke</button>
    </div> )
}





















// export default function getJoke() {
//     const URL = "https://official-joke-api.appspot.com/random_joke";

//     const [joke, setJoke] = useState({});

//     const getNewJoke = async () => {
//         let res = await fetch(URL);
//         let jsonRes = await res.json();
// console.log(jsonRes);
//         setJoke({setup: jsonRes.setup, punchline: jsonRes.punchline})
//     }

//     useEffect(() => {
//         const getFirstJoke = async () => {
//         let res = await fetch(URL);
//         let jsonRes = await res.json();
//         setJoke({setup: jsonRes.setup, punchline: jsonRes.punchline})
//     }
//     getFirstJoke();
//     }, [] );

//     return ( <div>
//         <h1>Jokes !</h1>
//         <h3>{joke.setup}</h3>
//         <h3>{joke.punchline}</h3>

//         <button onClick={getNewJoke} style={{border: "0.5px white solid"}}>get joke</button>
//     </div> )
// }


















// export default function Joke() {
//     const URL = "https://official-joke-api.appspot.com/random_joke";

// const [Joke, setJoke] = useState({});

// const getNewJoke   = async ()  => {
//    let res = await fetch(URL);
//     let jsonRespon = await res.json();
//     console.log(jsonRespon);
//     setJoke({setup: jsonRespon.setup, punchline: jsonRespon.punchline})
// }

// useEffect( () => {
//     const getFirstJoke   = async ()  => {
//    let res = await fetch(URL);
//     let jsonRespon = await res.json();
//     console.log(jsonRespon);
//     setJoke({setup: jsonRespon.setup, punchline: jsonRespon.punchline})
// }
// getFirstJoke();
// }, []);

//     return ( <div>
//         <h2>joker!</h2>
//        <h3> {Joke.setup}</h3>
//         <h3>{Joke.punchline}</h3>

//         <button onClick={getNewJoke}>get joke</button>

//     </div> )
// }