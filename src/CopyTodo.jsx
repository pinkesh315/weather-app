import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";

export default function CopyTodo() {
     const [todos, setTodos] = useState(() => {
        let savedTodos = localStorage.getItem("todos");
        return savedTodos ? JSON.parse(savedTodos) : [{task: "hello pinku", id: uuidv4(), isDone: false}];
     });

useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
}, [todos]);

     const [newTodos, setNewTodos] = useState("");

     let handleKeyPress = (e) => {
        if (e.key ==="Enter") {
            addNewTask();
        }
     }

    let updateTodoValue = (e) => {
      setNewTodos(e.target.value)
    }

    let addNewTask = () => {
        if(newTodos.trim() === "") return;
        setTodos((prevTodos) => {
            return [...prevTodos, {task: newTodos, id: uuidv4(), isDone: false}]
        })
        setNewTodos("");
    }

    let deleteTodo = (id) => {
        setTodos((prevTodos) => {
         return   prevTodos.filter(todo => todo.id != id)
        })
    };

    let markUsdone = (id) => {
        setTodos((prevTodos) => {
       return prevTodos.map(todo => {
        if( todo.id === id){
            return {...todo, isDone: !todo.isDone}
        } else{return todo }
       })
        })
    }

    return (
        <div>
            <h2>Copy Todo List </h2>
            <input type="text" onChange={updateTodoValue} value={newTodos} placeholder="write your task " onKeyPress={handleKeyPress} />
            <button onClick={addNewTask}>Add Task</button>

            <ul>
               
                {todos.map((todo) => (  
                  <li key={todo.id}>
                     <span style={{textDecoration: todo.isDone ? "line-through" : "none"}}>
                        {todo.task}</span> 
                      <button onClick={() => markUsdone(todo.id)}>{todo.isDone ? "undo" : "done"}</button>
                    <button onClick={() => deleteTodo(todo.id)}>Delete</button>
               </li>
                 
                ) )}
                </ul>
         </div> 
  )}