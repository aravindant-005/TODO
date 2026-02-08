package com.todo.backend.service;

import com.todo.backend.model.User;
import com.todo.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository repo;

    public User signup(User user){
        return repo.save(user);
    }

    public User login(String username,String password){
        User u = repo.findByUsername(username);
        if(u != null && u.getPassword().equals(password))
            return u;
        return null;
    }
}
