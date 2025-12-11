import {useState, useEffect} from 'react';
import { v4 as uuidv4 } from 'uuid';
import "./TodoList.css";

export default function TodoList() {
const [todos, setTodos] = useState(() => {
    let savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [{ task: "Learn React", id: uuidv4(), isDone: false }];
});
    const [newTodo, setNewTodo] = useState(""); 

    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);
    
    let markUsdone = (id) => {
        setTodos((prevTodos) => {
            return prevTodos.map(todo => {
                if (todo.id === id) {
                    return {...todo, isDone: !todo.isDone};
                } else {
                    return todo;
                }
            })
        })
    }


//     let markUsdone = (id) => {
// setTodos((prevTodos) => {
//     return prevTodos.map(todo => {
//         if (todo.id === id) {
//             return{...todo, isDone: !todo.isDone};
//         } else {
//             return todo;
//         }
//     })
// })
//     }

    let addNewTask = () => {
        if (newTodo.trim() === "") return;
        setTodos((prevTodos) => {
            return [...prevTodos, { task: newTodo, isDone: false, id: uuidv4()}]
        })
        setTodos("");
    }

    // let addNewTask = () => {
    //     if (newTodo.trim() === "") return; // Prevent adding empty todos
    //     setTodos((prevTodos) => {
    //    return  [...prevTodos, { task: newTodo, id: uuidv4(), isDone: false }];
           
//         });
//  setNewTodo("");
//     }

    // let deleteTodo = (id) => {
    //     setTodos((prevTodos) => prevTodos.filter(todo => todo.id !== id));
    // }

let deleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter(todo => todo.id !== id));
}


    let updateTodoValue = (e) => {
        setNewTodo(e.target.value);
    }

    let markUsdoneAll = () => {
        setTodos((prevTodos) => {
            return prevTodos.map(todo => {
                return {...todo, isDone: true};
            })
        })
    }

    let handleKeyPress = (e) => {
    if (e.key === "Enter") {
        addNewTask();
    }
}

    return (
        <div className="todo-container">

            <input 
              type="text" 
              value={newTodo} 
              onKeyPress={handleKeyPress} 
              onChange={updateTodoValue} 
              placeholder="Add tasks..."
              className="todo-input"
            />

            <button onClick={addNewTask} className="add-btn">Add Todo</button>

            <h2>Todo List by PUSHPENDRA <i style={{color: "red",}} className="fa-solid fa-heart"></i></h2>

            <ul className="todo-list">
                {todos.map(todo => (
                    <li key={todo.id} className="todo-item">
                        <span 
                          className={`todo-text ${todo.isDone ? "done" : ""}`}
                        >
                            {todo.task}
                        </span>

                        <div>
                            <button 
                              onClick={() => markUsdone(todo.id)} 
                              className="btn done-btn"
                            >
                              {todo.isDone ? "Undo" : "Done"}
                            </button>

                            <button 
                              onClick={() => deleteTodo(todo.id)} 
                              className="btn delete-btn"
                            >
                              Delete
                            </button>
                        </div>
                    </li>
                ))}
            </ul>

            <button onClick={markUsdoneAll} className="upper-all-btn"> Mark Us doneAll </button>
        </div>
    );
}