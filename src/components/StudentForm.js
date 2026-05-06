import React, { useState, useEffect } from "react";
import axios from "axios";

function StudentForm({ refresh, editingStudent, setEditingStudent }) {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  // Load selected student into form
  useEffect(() => {
    if (editingStudent) {
      setName(editingStudent.name);
      setCourse(editingStudent.course);
    }
  }, [editingStudent]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editingStudent) {
      // UPDATE
      await axios.put(
        `http://localhost:5000/api/students/${editingStudent._id}`,
        { name, course }
      );
      setEditingStudent(null);
    } else {
      // ADD
      await axios.post("http://localhost:5000/api/students", {
        name,
        course,
      });
    }

    setName("");
    setCourse("");
    refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{editingStudent ? "Edit Student" : "Add Student"}</h2>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />

      <button type="submit">
        {editingStudent ? "Update" : "Add"}
      </button>
    </form>
  );
}

export default StudentForm;