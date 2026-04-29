import React, { useState, useEffect } from 'react';
import StudentService from './services/StudentService';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all students on component mount
  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await StudentService.getAllStudents();
      setStudents(data);
    } catch (err) {
      setError('Failed to fetch students. Make sure the backend is running on http://localhost:8080');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddStudent = () => {
    setEditingStudent(null);
    setShowForm(true);
  };

  const handleEditStudent = (student) => {
    setEditingStudent(student);
    setShowForm(true);
  };

  const handleDeleteStudent = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await StudentService.deleteStudent(id);
        setStudents(students.filter(s => s.id !== id));
      } catch (err) {
        setError('Failed to delete student');
        console.error(err);
      }
    }
  };

  const handleFormSubmit = async (studentData) => {
    try {
      if (editingStudent) {
        // Update existing student
        await StudentService.updateStudent(editingStudent.id, studentData);
        setStudents(students.map(s => s.id === editingStudent.id ? { ...studentData, id: editingStudent.id } : s));
      } else {
        // Create new student
        await StudentService.createStudent(studentData);
        await fetchStudents();
      }
      setShowForm(false);
      setEditingStudent(null);
    } catch (err) {
      setError('Failed to save student');
      console.error(err);
    }
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingStudent(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Student Management System</h1>
        <p>Manage your students efficiently</p>
      </header>

      <main className="app-main">
        {error && <div className="error-message">{error}</div>}

        <div className="controls">
          <button 
            className="btn btn-primary" 
            onClick={handleAddStudent}
            disabled={showForm}
          >
            + Add New Student
          </button>
        </div>

        {showForm && (
          <StudentForm 
            student={editingStudent}
            onSubmit={handleFormSubmit}
            onCancel={handleFormCancel}
          />
        )}

        {loading ? (
          <div className="loading">Loading students...</div>
        ) : students.length === 0 ? (
          <div className="empty-state">
            <p>No students found. Click "Add New Student" to get started!</p>
          </div>
        ) : (
          <StudentList 
            students={students}
            onEdit={handleEditStudent}
            onDelete={handleDeleteStudent}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>&copy; 2024 Student Management System. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
