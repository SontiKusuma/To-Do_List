import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import InputContainer from "./components/InputContainer";
import TodoContainer from "./components/TodoContainer";

function App() {
  const [inputVal, setinputVal] = useState("");
  const [todos, setTodos] = useState([]);

  function writeTodo(e) {
    setinputVal(e.target.value);
  }

  function addTodo() {
    if (inputVal != "") {
      setTodos((prevTodos) => [...prevTodos, inputVal]);
      setinputVal('')
    }
  }

  function deleteTodo(todoIndex) {
    setTodos((prevTodos) => prevTodos.filter((prevTodos, prevTodosIndex) =>{
      return prevTodosIndex !== todoIndex;
  })
  );
  } 
  
  console.log(todos);

  return (
    <main>
      <h1>To do list</h1>
      <InputContainer
        inputVal={inputVal}
        writeTodo={writeTodo}
        addTodo={addTodo}
      />

      <TodoContainer todos={todos} deleteTodo={deleteTodo} />
    </main>
    //<h1>To do list</h1>
  );
}
export default App;
