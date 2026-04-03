import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function TaskDetaile() {
  const { id } = useParams();   // 🔥 dynamic id
  const [task, setTask] = useState(null);

  useEffect(() => {
    fetch(`http://127.0.0.1:5000/task/${id}`)
      .then(res => res.json())
      .then(data => setTask(data));
  }, [id]);

  return (
    <div>
      <h2>Task Details</h2>

      {task ? (
        <>
          <h3>{task.title}</h3>
          <p>{task.desc}</p>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default TaskDetaile;



/*
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import TaskDetaile from "./assets/taskdetaile";


function App() {
  return (
    <BrowserRouter>

      <h1>Task List</h1>

      <Link to="/task/1">Task 1</Link>
      <br />
      <Link to="/task/2">Task 2</Link>
      <br />
      <Link to="/task/3">Task 3</Link>

      <Routes>
       <Route path="/task/:id" element={<TaskDetaile/>} />
     </Routes>

    </BrowserRouter>
  );
}

export default App;    */