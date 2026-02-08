package com.todo.backend.repository;

import com.todo.backend.model.Todo;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface TodoRepository extends MongoRepository<Todo,String> {

    List<Todo> findByUsername(String username);
}
