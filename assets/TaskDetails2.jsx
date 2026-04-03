import { useParams } from "react-router-dom";
import useFetch from "./useFetch";

function TaskDetails2() {
  const { id } = useParams();

  const task = useFetch(`http://127.0.0.1:5000/task/${id}`);

  if (!task) return <h2>Loading...</h2>;

  return (
    <div>
      <h1>Task Details</h1>
      <h2>{task.title}</h2>
      <p>{task.desc}</p>
    </div>
  );
}

export default TaskDetails2;