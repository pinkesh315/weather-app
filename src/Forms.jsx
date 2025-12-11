import { useState } from "react"
import Comment from "./Comment"

// export default function Form() {
//    const [form, setform] = useState({fullName: "", fullSurename: "", Password: ""});


//     let handelInputChange = (event) => {
//         let fildNmae = event.target.name;
//         let newValue = event.target.value;
//        setform((currValu) => {
//      return {...currValu, [fildNmae] : newValue};
//        })
//     }

//     let handeSubmit = (event) => {
//         event.preventDefault();
//         console.log(form);
//         setform({fullName: "",
//              fullSurename: "",
//              Password: ""
//             });
//     }

//     return (
//         <form action="" onSubmit={handeSubmit}>
//             <label htmlFor="username">Name</label>
//             <input type="text" id="username" name="fullName" autoComplete="name" value={form.fullName} onChange={handelInputChange} /> <br /> <br />
//             <label htmlFor="lastname">last-Name</label>
//             <input type="text" id="lastname" name="fullSurename" autoComplete="family-name" value={form.fullSurename} onChange={handelInputChange} /> <br /> <br />
//             <label htmlFor="Password">Password</label>
//             <input type="password" autoComplete="new-password" id="Password" name="Password" value={form.Password} onChange={handelInputChange} /> <br /> <br />

//             <button>Submit</button>
//         </form>
//     )
// }

export default function Form({addNewComment}) {
        const [formData, setFormData] = useState({
            name: "",
            msg: "",
            rating: ""
        })

let handelFildSubmit = (event) => {
   setFormData((preVal) => {
    return {...preVal, [event.target.name]: event.target.value};
    })
}

let handeSubmit = (event) => {
    addNewComment(formData);
event.preventDefault();
console.log(formData);
setFormData({
            name: "",
            msg: "",
            rating: ""
        })
}


    return ( <form action="" onSubmit={handeSubmit}>
        <label htmlFor="name" style={{marginRight: "0.5rem"}}>Name</label>
        <input type="text" name="name"  id="name" value={formData.name} onChange={handelFildSubmit} /> <br /><br />

        <label htmlFor="msg" style={{marginRight: "0.5rem"}}>Message</label>
        <textarea name="msg" id="msg" value={formData.msg} onChange={handelFildSubmit} ></textarea> <br /><br />

         <label htmlFor="rating" style={{marginRight: "0.5rem"}}>Rating</label>
        <input type="number" name="rating" id="rating" min={1} max={5} value={formData.rating} onChange={handelFildSubmit} /> <br /><br />
    

        <button>Send</button>
    </form> )
}