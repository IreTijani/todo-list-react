import './App.css'
import { useState } from 'react'

function Header({title,taskCount}){
  return (
    <div className = "container">
      <h1>{title}</h1>
      <p>You have {taskCount} tasks remaining</p>
    </div>
  )
}

function TaskInput({addFunction}){
  return (
    <div className = "container">
      <input placeholder="Add a new task..."/>
      <button onClick = {addFunction}>Add</button>
    </div>
  )
}

function MainPage(){
  const appName = "My Todo App";
  const [taskCount,setTaskCount] = useState(3);

  function addTask(){
    setTaskCount(taskCount+1);
  }

  return (
    <div className = "container">
      <Header title = {appName} taskCount = {taskCount}/>
      <TaskInput addFunction = {addTask}/>
    </div>
  )
}

export default MainPage;
