import React from 'react';
import './StudentList.css';

function StudentList({ students, onEdit, onDelete }) {
  return (
    <div className="student-list">
      <table className="students-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td className="id-cell">{student.id}</td>
              <td className="name-cell">{student.name}</td>
              <td className="email-cell">{student.email}</td>
              <td className="course-cell">{student.course}</td>
              <td className="actions-cell">
                <button 
                  className="btn btn-secondary"
                  onClick={() => onEdit(student)}
                >
                  Edit
                </button>
                <button 
                  className="btn btn-danger"
                  onClick={() => onDelete(student.id)}
                >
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

export default StudentList;
