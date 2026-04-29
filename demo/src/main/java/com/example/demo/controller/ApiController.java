package com.example.demo.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class ApiController {

    @GetMapping
    public ResponseEntity<Map<String, String>> apiRoot() {
        Map<String, String> response = new HashMap<>();
        response.put("message", "Student Management API");
        response.put("version", "1.0.0");
        response.put("status", "Running");
        response.put("endpoints", "/api/students");
        return ResponseEntity.ok(response);
    }
}
