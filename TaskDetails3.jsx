import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function TaskDetails3() {
  const { id } = useParams();
  const [task, setTask] = useState(null);

  useEffect(() => {
    fetch(`http://127.0.0.1:5000/task/${id}`)
      .then(res => res.json())
      .then(data => setTask(data));
  }, [id]);

  if (!task) return <h2>Loading...</h2>;

  return (
    <div>
      <h2>{task.title}</h2>
      <p>{task.desc}</p>
    </div>
  );
}

export default TaskDetails3;