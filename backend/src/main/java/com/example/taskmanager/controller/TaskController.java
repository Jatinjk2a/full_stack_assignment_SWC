package com.example.taskmanager.controller;

import com.example.taskmanager.dto.TaskRequest;
import com.example.taskmanager.model.Task;
import com.example.taskmanager.model.User;
import com.example.taskmanager.service.TaskService;
import com.example.taskmanager.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "http://localhost:5173")
public class TaskController {

    private final TaskService taskService;
    private final UserService userService;

    public TaskController(TaskService taskService, UserService userService) {
        this.taskService = taskService;
        this.userService = userService;
    }

    @GetMapping
    public ResponseEntity<List<Task>> getTasks(Authentication authentication) {
        User user = userService.findByEmail(authentication.getName());
        return ResponseEntity.ok(taskService.getTasksForUser(user));
    }

    @PostMapping
    public ResponseEntity<Task> createTask(@RequestBody TaskRequest request, Authentication authentication) {
        User user = userService.findByEmail(authentication.getName());
        Task task = new Task(request.getTitle(), request.getDescription(), request.getStatus(), user);
        return ResponseEntity.ok(taskService.createTask(task));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateTask(@PathVariable Long id, @RequestBody TaskRequest request, Authentication authentication) {
        Task task = taskService.findById(id);
        if (task == null || !task.getUser().getEmail().equals(authentication.getName())) {
            return ResponseEntity.status(404).body("Task not found or access denied");
        }
        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setStatus(request.getStatus());
        return ResponseEntity.ok(taskService.updateTask(task));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTask(@PathVariable Long id, Authentication authentication) {
        Task task = taskService.findById(id);
        if (task == null || !task.getUser().getEmail().equals(authentication.getName())) {
            return ResponseEntity.status(404).body("Task not found or access denied");
        }
        taskService.deleteTask(task);
        return ResponseEntity.ok("Task deleted");
    }
}
