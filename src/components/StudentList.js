import React, { useEffect, useState } from "react";
import axios from "axios";

function StudentList({ setEditingStudent }) {
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    const res = await axios.get("http://localhost:5000/api/students");
    setStudents(res.data);
  };

  const deleteStudent = async (id) => {
    await axios.delete(`http://localhost:5000/api/students/${id}`);
    fetchStudents();
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div>
      <h2>Student List</h2>

      {students.map((student) => (
        <div key={student._id}>
          <p>{student.name} - {student.course}</p>

          <button onClick={() => setEditingStudent(student)}>
            Edit
          </button>

          <button onClick={() => deleteStudent(student._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default StudentList;