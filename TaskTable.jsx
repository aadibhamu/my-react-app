import { useEffect, useState } from "react";      // यह file database से tasks fetch करके table में दिखाती है।
import { Link } from "react-router-dom";

function TaskTable() {

    const [tasks, setTasks] = useState([]);     // यह सारे tasks store करेगा।

    // GET ALL TASKS
    useEffect(() => {
        fetch("http://localhost:5000/tasks")
        .then(res => res.json())
        .then(data => setTasks(data));
    }, []);                                            //यह backend से tasks लाता है।

    // DELETE TASK
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm("Are you sure you want to delete this task?");

        if (!confirmDelete) return;

        const response = await fetch(`http://localhost:5000/deleteTask/${id}`, {
            method: "DELETE"
        });

        const data = await response.text();

        alert(data);

        // UI se bhi remove karna
        setTasks(tasks.filter(task => task._id !== id));
    };

    return (
        <div>
            <h2>Saved Tasks</h2>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Assign To</th>
                        <th>Priority</th>
                        <th>Category</th>
                        <th>Deadline</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {tasks.map((task) => (                        // यह loop लगाकर सारे tasks दिखाता है।
                        <tr key={task._id}>
                            <td>{task.title}</td>
                            <td>{task.description}</td>
                            <td>{task.assignTo}</td>
                            <td>{task.priority}</td>
                            <td>{task.category}</td>
                            <td>{task.deadline}</td>

                            <td>

                                <Link to={`/update/${task._id}`}>       // यह task id update page को भेजता है।   
                                    Update
                                </Link>                         

                                {" | "}

                                <button onClick={() => handleDelete(task._id)}>   //यह task delete करता है।
                                    Delete
                                </button>

                            </td>

                        </tr>
                    ))}
                </tbody>

            </table>
        </div>
    );
}

export default TaskTable;