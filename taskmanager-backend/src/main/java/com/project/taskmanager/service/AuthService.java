package com.project.taskmanager.service;

import com.project.taskmanager.entity.User;

public interface AuthService {

    User register(User user);

    String login(String email, String password);
}