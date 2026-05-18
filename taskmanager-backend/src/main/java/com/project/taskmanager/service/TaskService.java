package com.project.taskmanager.service;

import com.project.taskmanager.entity.Task;

import java.util.List;

public interface TaskService {

    Task createTask(Task task, String email);

    List<Task> getUserTasks(String email);

    Task updateTask(Long id, Task task, String email);

    void deleteTask(Long id, String email);
}