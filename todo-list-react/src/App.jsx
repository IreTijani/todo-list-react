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
  const [inputText,setInputText] = useState("");

  function handleChange(event){
    setInputText(event.target.value);
  }

  function handleAdd(){
    if (inputText.trim() === ""){
      return;
    }

    addFunction(inputText)
    setInputText("")
  }

  function handleKeyEvent(event){
    if (event.key === 'Enter'){
      handleAdd();
    }
  }


  return (
    <div className = "container">
      <input placeholder="Add a new task..." value={inputText} onChange={handleChange}
      onKeyDown = {handleKeyEvent}/>
      <button onClick = {handleAdd}>Add</button>
    </div>
  )
}

  function TaskList({tasks,toggleTask,deleteTask}){
    return (
      <div>
        {tasks.map((task,index)=>
          <p key={task.id} onClick = {()=>toggleTask(task)}>
            <span className ={task.completed ? "completed" : "text"} >{task.text}</span>
            <button
            className = "delete-button"
            onClick = {(event)=> {
              event.stopPropagation();
              deleteTask(task)}
              }>
              Delete
            </button>
            </p>
          
      )}
      </div>
    )
  }



function MainPage(){
  const appName = "My Todo App";
  const [tasks,setTasks] = useState([]);

  function addTask(text){
    const newTask = {id:Date.now(),text:text,completed:false};
    setTasks([...tasks,newTask])
  }

  function deleteTask(taskToDelete){
  
    const updatedTasks = tasks.filter((task=> task.id !== taskToDelete.id));

          setTasks(updatedTasks);
  }

  function toggleTask(clickedTask){
    const updatedTasks = tasks.map((task)=>{
      if (task.id==clickedTask.id){
        return {...task,
          completed: !task.completed
        } 
      } else {
        return task
      }
    });

          setTasks(updatedTasks);

  }



  return (
    <div className = "container">
      <Header title = {appName} taskCount = {tasks.length}/>
      <TaskInput addFunction = {addTask}/>
      <TaskList tasks = {tasks} toggleTask = {toggleTask} deleteTask = {deleteTask}/>
    </div>
  ) 

}

export default MainPage;
