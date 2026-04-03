import { useState } from "react";

function Tasktable1() {

  const [students, setStudents] = useState([
    { id: 1, name: "Rahul", marks: 80 },
    { id: 2, name: "Aman", marks: 35 },
    { id: 3, name: "Aditya", marks: 90 }
  ]);

  // Delete Function
  const deleteStudent = (id) => {
    const updated = students.filter((s) => s.id !== id);
    setStudents(updated);
  };

  return (
    <div>
      <h2>Student Management</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Marks</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.marks}</td>

              {/* Condition */}
              <td>
                {s.marks >= 40 ? "Pass ✅" : "Fail ❌"}
              </td>

              {/* Button */}
              <td>
                <button onClick={() => deleteStudent(s.id)}>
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

export default Tasktable1;