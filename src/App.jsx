import { useState } from "react";
import "./App.css";
import Task from "./conponents/Task";
import Input from "./conponents/Input";

function App() {
  //since the state of input tag also affects the state of
  //the task tag hence we will have to define the state here.
  const [task, setTask] = useState("");

  const [tasks, setTasks] = useState([]);

  function handleClick() {
    if (task.trim() !== "") {
          const newTask = {
      id: Date.now(), // or use uuid() if needed
      text: task
    };
      setTasks(prev=>[newTask,...prev]);  // add to beginning
      setTask("");  // clear input
    }
  }

  function deleteTask(index){
    setTasks(tasks.filter((t)=>t.id!==index));
  }
  return (
    <>
      <main>
        <h1>To do list</h1>
        <Input inputVal={task} setTask={setTask} addTodo={handleClick}/>

        <Task task={tasks} deleteTask={deleteTask} />
      </main>
    </>
  );
}

export default App;
