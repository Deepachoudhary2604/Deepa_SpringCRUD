package com.deepa.ecomapp.service;

import com.deepa.ecomapp.model.Student;

import java.util.List;
import java.util.Optional;

/**
 * Service interface for Student business logic.
 */
public interface StudentService {

    Student createStudent(Student student);

    List<Student> getAllStudents();

    Optional<Student> getStudentById(int id);

    Student updateStudent(int id, Student student);

    boolean deleteStudent(int id);
}
