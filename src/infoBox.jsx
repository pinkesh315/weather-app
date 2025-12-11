import Card from '@mui/material/Card';

import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';

import Typography from '@mui/material/Typography';

export default function infoBox({info}) {

   const img_cold = "https://images.unsplash.com/photo-1640882681635-9a79c8233e45?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2VhdGhlciUyMGNvbGR8ZW58MHx8MHx8fDA%3D";
   const img_hot = "https://media.istockphoto.com/id/137199031/photo/sun-in-the-blue-sky-with-lensflare.webp?a=1&b=1&s=612x612&w=0&k=20&c=Fai80s7EOp9OeU3lVN_iQAc-SMpdzwm0SDvAQ_yYFXk=";
   const img_rain = "https://media.istockphoto.com/id/1429701799/photo/raindrops-on-asphalt-rain-rainy-weather-downpour.webp?a=1&b=1&s=612x612&w=0&k=20&c=jc45vpqNDgrvRZAn2foO82IhW9rUeXbQfxvLZaDW8H8=";

 const humidity = info?.humidity ?? 0;
 const temp = info?.temp ?? 0;

   const selectedImage = humidity >= 85 ? img_rain : (temp > 25 ? img_hot : img_cold);

    return( <div style={{textAlign: "center"}}>

<div style={{display: "flex", justifyContent: "center", lineHeight: "30px", padding: "1rem"}}>
 <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140, width: 350 }}
        image={selectedImage}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h6" component="div">
             {info.city}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
        humidity-- {info.humidity} <br />
        tempreture -- {info.temp}&deg;c <br />
        min-tempreture -- {info.tempMin}&deg;c <br />
        mix-tempreture -- {info.tempMax}&deg;c <br />
         The Weather <b>{info.weather}</b> feels like {info.feelsLike}&deg;c <br />
        </Typography>
      </CardContent>
    
    </Card>
    </div>

    </div> )
}