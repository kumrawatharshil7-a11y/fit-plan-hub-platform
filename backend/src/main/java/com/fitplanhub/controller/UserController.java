package com.fitplanhub.controller;

import com.fitplanhub.dto.TrainerResponse;
import com.fitplanhub.security.JwtUtil;
import com.fitplanhub.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @GetMapping("/trainers")
    public ResponseEntity<List<TrainerResponse>> getAllTrainers(
            @RequestHeader("Authorization") String token) {
        Long userId = extractUserId(token);
        return ResponseEntity.ok(userService.getAllTrainers(userId));
    }
    
    @GetMapping("/trainers/{trainerId}")
    public ResponseEntity<TrainerResponse> getTrainerById(
            @PathVariable Long trainerId,
            @RequestHeader("Authorization") String token) {
        Long userId = extractUserId(token);
        return ResponseEntity.ok(userService.getTrainerById(trainerId, userId));
    }
    
    @GetMapping("/following")
    public ResponseEntity<List<TrainerResponse>> getFollowedTrainers(
            @RequestHeader("Authorization") String token) {
        Long userId = extractUserId(token);
        return ResponseEntity.ok(userService.getFollowedTrainers(userId));
    }
    
    @PostMapping("/trainers/{trainerId}/follow")
    public ResponseEntity<Void> followTrainer(
            @PathVariable Long trainerId,
            @RequestHeader("Authorization") String token) {
        Long userId = extractUserId(token);
        userService.followTrainer(trainerId, userId);
        return ResponseEntity.ok().build();
    }
    
    @DeleteMapping("/trainers/{trainerId}/follow")
    public ResponseEntity<Void> unfollowTrainer(
            @PathVariable Long trainerId,
            @RequestHeader("Authorization") String token) {
        Long userId = extractUserId(token);
        userService.unfollowTrainer(trainerId, userId);
        return ResponseEntity.noContent().build();
    }
    
    private Long extractUserId(String token) {
        String jwt = token.replace("Bearer ", "");
        return jwtUtil.extractClaim(jwt, claims -> claims.get("userId", Long.class));
    }
}
