package com.project.taskmanager.service;

import com.project.taskmanager.entity.User;

import java.util.Optional;

public interface UserService {

    User saveUser(User user);

    Optional<User> getUserByEmail(String email);
}