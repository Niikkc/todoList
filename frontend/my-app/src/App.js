import { useState, useEffect } from 'react';
import "./App.css"

import Navbar from "./navbar";
import Calendar from './calendar';

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState('');
  const [description, setDescription] = useState('');
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [dueDate, setDueDate] = useState('');
  const [currentTab, setCurrentTab] = useState("todo");

  useEffect(() => {
    fetch('http://127.0.0.1:8000/tasks')
      .then(res => res.json())
      .then(data => setTasks(data));
  }, []);

  const addTask = async () => {
    const res = await fetch('http://127.0.0.1:8000/add_task', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        text,
        description,
        due_date : dueDate

      })
    });
    const task = await res.json();
    setTasks([...tasks, task]);
    setText('');
  }

  const  clearTasks = async () =>{
    await fetch('http://127.0.0.1:8000/clear_tasks', {
      method: 'POST',
    });
    setTasks([]);
  }


  const priorityColor = (priority) => {
    if (!priority){
      return "#c8d6e5";
    }
    const p = priority.toLowerCase();
    switch (p) {
      case "high":
        return "#ff6b6b";
      case "medium":
        return "#feca57";
      case "low":
        return "#48dbfb";
      default:
        return "#c8d6e5";
    }
  };

  const toggleExpand = (index) => {
    setExpandedIndex( expandedIndex === index ? null : index)
  }


  return (
    <>
    <Navbar currentTab={currentTab} setCurrentTab={setCurrentTab} />

    {currentTab === "todo" && (
      <div>
        {
          <div className='outerContainer'>
            <div className="container">
              <h1>To-Do Test</h1>


              <div className="input-group">
                <input
                  type="text"
                  placeholder="Enter a new task..."
                  value={text}
                  onChange={(e) => setText(e.target.value)}

                  onKeyDown={(e) =>{
                    if (e.key === "Enter"){
                      addTask()
                    }
                  }}
                />

                <textarea
                  placeholder="Description (optional)"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />

                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                />
                
              </div>


              <div>
                <button onClick={addTask} className = "addButton">Add Task</button>
              </div>
              <div>
                <button onClick = {clearTasks} className = "clearButton" >Clear Tasks</button>
              </div>

              
            </div>

          <div className='container'>
            <h1>To-Do Test</h1>
            <ul className="task-list">
              {tasks.map((task, index) => (
                <li
                  key={index}
                  style={{ borderLeft: `20px solid ${priorityColor(task.priority)}` }}
                  onClick = {() => toggleExpand(index)}
                  className = "task-item"

                >

                  <div className="task-header">

                    {task.text}
                    
                    
                    <span className="priority">{task.priority} priority</span>
                  </div>

                  {expandedIndex === index && (
                    <div className="task-details">
                      {task.description && (
                        <p><strong>Description:</strong> {task.description}</p>
                      )}
                      {task.due_date && (
                        <p><strong>Due:</strong> {task.due_date}</p>
                      )}
                    </div>
                  )}
                  
                </li>
              ))}
            </ul>
          </div>

        </div>
        }
      </div>
    )}

    {currentTab === "calendar" && (
      <div className="container">
        {currentTab === "calendar" && (
          <Calendar />
        )}

      </div>
    )}
    
    </>
  );
}

// const styles = {
//   background: {
//     // width: "450px",
//     // margin: "40px auto",
//     fontFamily: "Arial",
//     background: "linear-gradient(135deg, #575656ff,  #949494ff)", 
//     height : "100vh",
//     width : "100%",
//     padding : "20px",
//     color : "white",
    
//   },
  
//   h1 : {
//     textAlign : "center",
//     color : "#333"
//   },

//   titleContainer : {
//     alignItems : "center",
//   },

//   inputBox: {
//     display: "flex",
//     flexDirection: "column",
//     gap: "10px",
//     marginBottom: "25px",
//   },
//   input: {
//     padding: "10px",
//     fontSize: "16px",
//   },
//   button: {
//     padding: "12px",
//     backgroundColor: "#4f46e5",
//     color: "white",
//     border: "none",
//     cursor: "pointer",
//     fontWeight: "bold",
//   },
//   taskList: {
//     display: "flex",
//     flexDirection: "column",
//     gap: "15px",
//     backgroundColor : "#757575ff"
//   },
//   taskItem: {
//     padding: "15px",
//     border: "1px solid #ccc",
//     borderRadius: "6px",
//   },
// };

export default App;