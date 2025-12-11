import React from "react";
import { useState } from "react";


export default function Counter() {
    const [moves, setMoves] = useState({blue: 0, red: 0, yellow: 0, green: 0});
    let [arr, setArr] = useState(["no moves yet"]);


  let  updateBlue = () => {
    //   moves.blue += 1;
        setMoves((prevMoves) => ({
            ...prevMoves,
            blue: prevMoves.blue + 1
        } ));

        setArr((prevArr) => {  return [...prevArr, 'blue moves', ",", "  "]});
        console.log(arr);
       
    }

     let  updateRed = () => {
        setMoves((prevMoves) => ({
            ...prevMoves,
            red: prevMoves.red + 1
        } ));
       
    }
   
     let  updateYellow = () => {
        setMoves((prevMoves) => ({
            ...prevMoves,
            yellow: prevMoves.yellow + 1
        } ));
       
    }

     let  updateGreen = () => {
        setMoves((prevMoves) => ({
            ...prevMoves,
            green: prevMoves.green + 1
        } ));
       
    }

    // setArr((prevArr) => {  return [...prevArr, 'blue moves']});
    // console.log(arr);
       
    return (
        <div>
            <h4>game begins</h4>
            <p>{arr}</p>
            <div className="board">
                <p>Blue moves: {moves.blue}</p>
                <button style={{backgroundColor: "blue"}} onClick={updateBlue}>+1</button>
                <p>Red moves: {moves.red}</p>
                <button style={{backgroundColor: "red"}} onClick={updateRed}>+1</button>
                <p>Yellow moves: {moves.yellow}</p>
                <button style={{backgroundColor: "yellow", color: "black"}} onClick={updateYellow}>+1</button>
                <p>Green moves: {moves.green}</p>
                <button style={{backgroundColor: "green"}} onClick={updateGreen}>+1</button>

            </div>
            
        </div>
    )
}