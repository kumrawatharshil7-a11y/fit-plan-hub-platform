package com.fitplanhub.controller;

import com.fitplanhub.dto.FitnessPlanRequest;
import com.fitplanhub.dto.FitnessPlanResponse;
import com.fitplanhub.security.JwtUtil;
import com.fitplanhub.service.FitnessPlanService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/plans")
public class FitnessPlanController {
    
    @Autowired
    private FitnessPlanService planService;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    @PostMapping
    public ResponseEntity<FitnessPlanResponse> createPlan(
            @Valid @RequestBody FitnessPlanRequest request,
            @RequestHeader("Authorization") String token) {
        Long userId = extractUserId(token);
        return ResponseEntity.ok(planService.createPlan(userId, request));
    }
    
    @PutMapping("/{planId}")
    public ResponseEntity<FitnessPlanResponse> updatePlan(
            @PathVariable Long planId,
            @Valid @RequestBody FitnessPlanRequest request,
            @RequestHeader("Authorization") String token) {
        Long userId = extractUserId(token);
        return ResponseEntity.ok(planService.updatePlan(planId, userId, request));
    }
    
    @DeleteMapping("/{planId}")
    public ResponseEntity<Void> deletePlan(
            @PathVariable Long planId,
            @RequestHeader("Authorization") String token) {
        Long userId = extractUserId(token);
        planService.deletePlan(planId, userId);
        return ResponseEntity.noContent().build();
    }
    
    @GetMapping("/all")
    public ResponseEntity<List<FitnessPlanResponse>> getAllPlans(
            @RequestHeader(value = "Authorization", required = false) String token) {
        Long userId = token != null ? extractUserId(token) : null;
        return ResponseEntity.ok(planService.getAllPlans(userId));
    }
    
    @GetMapping("/{planId}")
    public ResponseEntity<FitnessPlanResponse> getPlanById(
            @PathVariable Long planId,
            @RequestHeader("Authorization") String token) {
        Long userId = extractUserId(token);
        return ResponseEntity.ok(planService.getPlanById(planId, userId));
    }
    
    @GetMapping("/trainer/{trainerId}")
    public ResponseEntity<List<FitnessPlanResponse>> getTrainerPlans(
            @PathVariable Long trainerId,
            @RequestHeader("Authorization") String token) {
        Long userId = extractUserId(token);
        return ResponseEntity.ok(planService.getTrainerPlans(trainerId, userId));
    }
    
    @GetMapping("/feed")
    public ResponseEntity<List<FitnessPlanResponse>> getFeedPlans(
            @RequestHeader("Authorization") String token) {
        Long userId = extractUserId(token);
        return ResponseEntity.ok(planService.getFeedPlans(userId));
    }
    
    @GetMapping("/subscribed")
    public ResponseEntity<List<FitnessPlanResponse>> getSubscribedPlans(
            @RequestHeader("Authorization") String token) {
        Long userId = extractUserId(token);
        return ResponseEntity.ok(planService.getSubscribedPlans(userId));
    }
    
    @PostMapping("/{planId}/subscribe")
    public ResponseEntity<Void> subscribeToPlan(
            @PathVariable Long planId,
            @RequestHeader("Authorization") String token) {
        Long userId = extractUserId(token);
        planService.subscribeToPlan(planId, userId);
        return ResponseEntity.ok().build();
    }
    
    @DeleteMapping("/{planId}/subscribe")
    public ResponseEntity<Void> unsubscribeFromPlan(
            @PathVariable Long planId,
            @RequestHeader("Authorization") String token) {
        Long userId = extractUserId(token);
        planService.unsubscribeFromPlan(planId, userId);
        return ResponseEntity.noContent().build();
    }
    
    private Long extractUserId(String token) {
        String jwt = token.replace("Bearer ", "");
        return jwtUtil.extractClaim(jwt, claims -> claims.get("userId", Long.class));
    }
}
