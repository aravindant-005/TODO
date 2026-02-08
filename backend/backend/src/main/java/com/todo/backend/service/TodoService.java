package com.todo.backend.service;

import com.todo.backend.model.Todo;
import com.todo.backend.repository.TodoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TodoService {

    @Autowired
    private TodoRepository repo;

    public Todo addTodo(Todo todo){
        return repo.save(todo);
    }

    public List<Todo> getTodos(String username){
        return repo.findByUsername(username);
    }

    public void deleteTodo(String id){
        repo.deleteById(id);
    }

    public Todo updateTodo(String id, Todo todo){
        todo.setId(id);
        return repo.save(todo);
    }
}
