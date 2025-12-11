import { useState } from "react";
import React from "react";

export default function LikeButton() {
    let [liked, setLiked] = useState(false);
    let [good, setGood] = useState(false);

   

    return (
        <> 
        <button onClick={  () => setLiked(!liked)}>
            {liked ? <p style={{fontSize: "40px", transition: "all 0.3s ease", color: "red",  scale: "1.2", borderRadius: "50%", border: "none"}}> <i className="fa-solid fa-heart"></i> </p> :  <p style={{fontSize: "40px", transition: "all 0.3s ease-in-out"}} ><i className="fa-regular fa-heart"></i></p>}
        </button>
<br /><br /><br /><br />
        <button onClick={ () => setGood(!good)}>
            {good ? <p style={{color: "red", fontSize: "40px"}}> <i className="fa-solid fa-thumbs-up"></i> </p> : <p style={{fontSize: "40px"}}> <i className="fa-regular fa-thumbs-up"></i> </p>}
        </button>

        </>
    )
}