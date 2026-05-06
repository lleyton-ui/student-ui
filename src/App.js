import React, { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

function App() {
  const [editingStudent, setEditingStudent] = useState(null);

  const refreshPage = () => {
    window.location.reload();
  };

  return (
    <div>
      <h1>Student Management</h1>

      <StudentForm
        refresh={refreshPage}
        editingStudent={editingStudent}
        setEditingStudent={setEditingStudent}
      />

      <StudentList setEditingStudent={setEditingStudent} />
    </div>
  );
}

export default App;