package com.project.taskmanager.controller;

import com.project.taskmanager.entity.Task;
import com.project.taskmanager.service.TaskService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    @Autowired
    private TaskService taskService;

    @PostMapping
    public Task createTask(@RequestBody Task task, Authentication authentication) {
        return taskService.createTask(task, authentication.getName());
    }

    @GetMapping
    public List<Task> getTasks(Authentication authentication) {
        return taskService.getUserTasks(authentication.getName());
    }

    @PutMapping("/{id}")
    public Task updateTask(@PathVariable Long id,
                           @RequestBody Task task,
                           Authentication authentication) {
        return taskService.updateTask(id, task, authentication.getName());
    }

    @DeleteMapping("/{id}")
    public String deleteTask(@PathVariable Long id, Authentication authentication) {
        taskService.deleteTask(id, authentication.getName());
        return "Task deleted successfully";
    }
}