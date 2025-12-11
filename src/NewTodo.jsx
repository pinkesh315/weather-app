import { useState, useEffect } from "react";
import { v4 as uuidv4 } from 'uuid';

export default function Todo() {
    const [todos, setTodos] = useState( () => {
        let savedTodos = localStorage.getItem("todos");
        return savedTodos ? JSON.parse(savedTodos) : [{task: "do code 1-hour", id: uuidv4(), isDone: false}];
    });

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos))
    }, [todos]);
    
    const [newTodos, setNewTodos] = useState("");

    let addNewTask = () => {
          if (newTodos.trim() === "") return ;
          setTodos((prevTodos) => {
            return [...prevTodos, {task: newTodos, id: uuidv4(), isDone: false}]
          })
          setNewTodos("");
    }

    let updateTodoValue = (event) => {
        setNewTodos(event.target.value)
    }

    let trackKeyPress = (event) => {
        if (event.key === "Enter") {
            addNewTask();
        }
    }

    let deleteTask = (id) => {
setTodos((prevTodos) =>  prevTodos.filter(todo => todo.id != id))}

    let markUsdone = (id) => {
        setTodos((prevTodos) => {
         return   prevTodos.map((todo) => {
                if(todo.id === id) {
                    return {...todo, isDone: !todo.isDone}
                } else {
                    return todo;
                }
            })
        })
    }

    return( <div>
        <h1>Todo List</h1>

<input type="text" placeholder="write task" value={newTodos} onChange={updateTodoValue} onKeyPress={trackKeyPress} />
<button onClick={addNewTask}>Add-task</button>

    <ul>  
         { todos.map(todo => (
              <li key={todo.id} style={{display: "flex", textAlign: "center"}}> <span style={{textDecoration: todo.isDone ? "line-through" : "none" }}>{todo.task}</span>
                <div>
                    <button onClick={() => deleteTask(todo.id)}>Delete</button>
                <button onClick={() => markUsdone(todo.id)}> {todo.isDone ? "Undo" : "Done"} </button>
                </div>
            </li>
           
        ))}

</ul> 

    </div> )
}