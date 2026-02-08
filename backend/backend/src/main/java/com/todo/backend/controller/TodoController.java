package com.todo.backend.controller;

import com.todo.backend.model.Todo;
import com.todo.backend.service.TodoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
@RequestMapping("/todo")
public class TodoController {

    @Autowired
    private TodoService service;

    @PostMapping("/add")
    public Todo add(@RequestBody Todo todo){
        return service.addTodo(todo);
    }

    @GetMapping("/{username}")
    public List<Todo> get(@PathVariable String username){
        return service.getTodos(username);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable String id){
        service.deleteTodo(id);
    }

    @PutMapping("/{id}")
    public Todo update(@PathVariable String id, @RequestBody Todo todo){
        return service.updateTodo(id, todo);
    }
}
