package com.example.demo.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.model.Student;
import com.example.demo.repository.StudentRepository;

@Service
public class StudentService {

    @Autowired
    private StudentRepository studentRepository;

    // CREATE: Save a new student
    public void createStudent(Student student) {
        studentRepository.saveStudent(student);
    }

    // READ: Get all students
    public List<Student> getAllStudents() {
        return studentRepository.findAllStudents();
    }

    // READ: Get a student by ID
    public Optional<Student> getStudentById(Integer id) {
        return studentRepository.findStudentById(id);
    }

    // UPDATE: Update a student
    public void updateStudent(Student student) {
        studentRepository.updateStudent(student);
    }

    // DELETE: Delete a student
    public void deleteStudent(Integer id) {
        studentRepository.deleteStudent(id);
    }
}
