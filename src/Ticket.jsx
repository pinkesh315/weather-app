 import TicketNum from "./TicketNum"
 export default function Ticket({ticket}) {
return (
    <div style={{backgroundColor: "skyblue", borderRadius: "1rem"}}>
        {ticket.map((num, idx) => {
            return  <TicketNum  num={num} key={idx}  />
        })}
    </div>
)
}