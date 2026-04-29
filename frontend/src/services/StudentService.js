import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/students';

const StudentService = {
  // Get all students
  getAllStudents: async () => {
    try {
      const response = await axios.get(API_BASE_URL);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get a student by ID
  getStudentById: async (id) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Create a new student
  createStudent: async (studentData) => {
    try {
      const response = await axios.post(API_BASE_URL, studentData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Update a student
  updateStudent: async (id, studentData) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/${id}`, studentData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Delete a student
  deleteStudent: async (id) => {
    try {
      const response = await axios.delete(`${API_BASE_URL}/${id}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};

export default StudentService;
