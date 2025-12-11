import { useState } from "react";
import Form from "./Forms";

export default function Comment() {
    const [comments, setComments] = useState([
        {
             name: "pinku",
            msg: "mind-blowing",
            rating: 5
        }
    ])

    let addNewComment = (comment) => {
//         if (!comment || typeof comment !== "object") return;
// if (!comment.msg || comment.msg.trim() === "") return;
        setComments((currComment) => [...currComment, comment])
    }

    return ( <div>
        <h1>All Comments</h1>

        <div>
       {comments.map((comment, idx) => (  
 <div key={idx} style={{border: "1px solid white", padding: "1rem", marginBottom: "0.5rem", borderRadius: "5px"}}>
    <span>@{comment.name}</span> 
    &nbsp; <br />
        <span>{comment.msg}</span> 
        &nbsp; <br />
        <span>{comment.rating}</span>
 </div>
       ))}

       
        </div>
        <Form  addNewComment={addNewComment}/>
    </div> )
}