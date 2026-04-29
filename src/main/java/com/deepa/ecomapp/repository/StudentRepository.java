package com.deepa.ecomapp.repository;

import com.deepa.ecomapp.model.Student;

import java.util.List;
import java.util.Optional;

/**
 * Repository interface for Student CRUD operations.
 */
public interface StudentRepository {

    int save(Student student);

    List<Student> findAll();

    Optional<Student> findById(int id);

    int update(Student student);

    int deleteById(int id);
}
