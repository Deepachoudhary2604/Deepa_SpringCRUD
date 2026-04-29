package com.deepa.ecomapp.service;

import com.deepa.ecomapp.model.Student;
import com.deepa.ecomapp.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Implementation of StudentService.
 * Contains business logic and delegates data access to the repository layer.
 */
@Service
public class StudentServiceImpl implements StudentService {

    private final StudentRepository studentRepository;

    @Autowired
    public StudentServiceImpl(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    @Override
    public Student createStudent(Student student) {
        studentRepository.save(student);
        return student;
    }

    @Override
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    @Override
    public Optional<Student> getStudentById(int id) {
        return studentRepository.findById(id);
    }

    @Override
    public Student updateStudent(int id, Student student) {
        student.setId(id);
        studentRepository.update(student);
        return student;
    }

    @Override
    public boolean deleteStudent(int id) {
        return studentRepository.deleteById(id) > 0;
    }
}
