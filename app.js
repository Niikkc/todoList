import { useEffect, useState } from "react";

function App(){
    const [ text , setText] = useState("");
    const [ dueDate , setDueDate] = useState("");
    const [ tasks, setTasks ] = useState("");

    const fetchTasks = async () => {
    const res = await fetch("http://127.0.0.1:8000/tasks");
    const data = await res.json();
    setTasks(data);
    };

    useEffect(() => {fetchTasks();});


    // Create a new task
    const addTask = async () => {
        const body = {
            text : text;
            due_date : dueDate || null;
        }
    };

     const res = await fetch("http://127.0.0.1:8000/add_task", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const newTask = await res.json();

    setTasks([...tasks, newTasks]);


    setText("")
    setDueDate("")
    return (
        <div style={styles.container}>
        <h1>AI To-Do List</h1>

        <div style={styles.inputBox}>
            <input
            type="text"
            placeholder="Task description"
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={styles.input}
            />

            <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            style={styles.input}
            />

            <button onClick={addTask} style={styles.button}>Add Task</button>
        </div>

        <div style={styles.taskList}>
            {tasks.map((task, idx) => (
            <div key={idx} style={styles.taskItem}>
                <div><strong>{task.task}</strong></div>
                <div>Priority: <b>{task.priority}</b></div>
                {task.due_date && <div>Due: {task.due_date}</div>}
            </div>
            ))}
        </div>
        </div>
    );
}

return (
    <div style={styles.container}>
      <h1>AI To-Do List</h1>

      <div style={styles.inputBox}>
        <input
          type="text"
          placeholder="Task description"
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={styles.input}
        />

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          style={styles.input}
        />

        <button onClick={addTask} style={styles.button}>Add Task</button>
      </div>

      <div style={styles.taskList}>
        {tasks.map((task, idx) => (
          <div key={idx} style={styles.taskItem}>
            <div><strong>{task.task}</strong></div>
            <div>Priority: <b>{task.priority}</b></div>
            {task.due_date && <div>Due: {task.due_date}</div>}
          </div>
        ))}
      </div>
    </div>
  );



const styles = {
  container: {
    width: "450px",
    margin: "40px auto",
    fontFamily: "Arial",
  },
  inputBox: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginBottom: "25px",
  },
  input: {
    padding: "10px",
    fontSize: "16px",
  },
  button: {
    padding: "12px",
    backgroundColor: "#4f46e5",
    color: "white",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
  },
  taskList: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  taskItem: {
    padding: "15px",
    border: "1px solid #ccc",
    borderRadius: "6px",
  },
};

export default App;