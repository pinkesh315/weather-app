import { useState } from "react";
import { genTicket, sum } from "./helper";
import Ticket from "./Ticket";

export default function LottryGame({n = 3, winningSum = 15}) {
    const [ticket, setTicket] = useState([""])
    let isWinner =  sum(ticket) === winningSum;

    let buyTicket = () => {
         setTicket(genTicket(n));
    }

    return (
        <div style={{border: "1px solid white", padding: "2rem", width: "100%", height: "100%"}}>
            <h3 style={{fontSize: "60px", color: "ButtonShadow"}}>Lottry Game</h3>
            <div style={{border: "1px solid black", borderRadius: "1rem", height: "40px", width: "100%"}}>
           <Ticket ticket={ticket}  />
            </div>
            <br /> <br />

            <button onClick={buyTicket} style={{backgroundColor: "ButtonFace", color: "white"}}>Buy New Ticket</button>

<h3 style={{backgroundColor: "yellow", color: "black", borderRadius: "1rem"}}>{isWinner && "Congratulation, You Won 🥳🥳🥳"}</h3>
        </div>
        

       
    )
}