package com.todo.backend.controller;

import com.todo.backend.model.User;
import com.todo.backend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin
@RequestMapping("/user")
public class UserController {

    @Autowired
    private UserService service;

    @PostMapping("/signup")
    public User signup(@RequestBody User user){
        return service.signup(user);
    }

    @PostMapping("/login")
    public User login(@RequestBody User user){
        return service.login(user.getUsername(),user.getPassword());
    }
}
