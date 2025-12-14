package com.fitplanhub.service;

import com.fitplanhub.dto.FitnessPlanRequest;
import com.fitplanhub.dto.FitnessPlanResponse;
import com.fitplanhub.model.FitnessPlan;
import com.fitplanhub.model.User;
import com.fitplanhub.repository.FitnessPlanRepository;
import com.fitplanhub.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class FitnessPlanService {
    
    @Autowired
    private FitnessPlanRepository planRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Transactional
    public FitnessPlanResponse createPlan(Long trainerId, FitnessPlanRequest request) {
        User trainer = userRepository.findById(trainerId)
                .orElseThrow(() -> new RuntimeException("Trainer not found"));
        
        if (trainer.getRole() != User.Role.TRAINER) {
            throw new RuntimeException("Only trainers can create plans");
        }
        
        FitnessPlan plan = new FitnessPlan();
        plan.setTitle(request.getTitle());
        plan.setDescription(request.getDescription());
        plan.setPrice(request.getPrice());
        plan.setDuration(request.getDuration());
        plan.setTrainer(trainer);
        
        plan = planRepository.save(plan);
        
        return buildPlanResponse(plan, null);
    }
    
    @Transactional
    public FitnessPlanResponse updatePlan(Long planId, Long trainerId, FitnessPlanRequest request) {
        FitnessPlan plan = planRepository.findById(planId)
                .orElseThrow(() -> new RuntimeException("Plan not found"));
        
        if (!plan.getTrainer().getId().equals(trainerId)) {
            throw new RuntimeException("You can only update your own plans");
        }
        
        plan.setTitle(request.getTitle());
        plan.setDescription(request.getDescription());
        plan.setPrice(request.getPrice());
        plan.setDuration(request.getDuration());
        
        plan = planRepository.save(plan);
        
        return buildPlanResponse(plan, null);
    }
    
    @Transactional
    public void deletePlan(Long planId, Long trainerId) {
        FitnessPlan plan = planRepository.findById(planId)
                .orElseThrow(() -> new RuntimeException("Plan not found"));
        
        if (!plan.getTrainer().getId().equals(trainerId)) {
            throw new RuntimeException("You can only delete your own plans");
        }
        
        planRepository.delete(plan);
    }
    
    public List<FitnessPlanResponse> getAllPlans(Long userId) {
        List<FitnessPlan> plans = planRepository.findAll();
        Set<Long> subscribedPlanIds = getSubscribedPlanIds(userId);
        
        return plans.stream()
                .map(plan -> buildPlanResponse(plan, subscribedPlanIds))
                .collect(Collectors.toList());
    }
    
    public List<FitnessPlanResponse> getTrainerPlans(Long trainerId, Long currentUserId) {
        List<FitnessPlan> plans = planRepository.findByTrainerId(trainerId);
        Set<Long> subscribedPlanIds = getSubscribedPlanIds(currentUserId);
        
        return plans.stream()
                .map(plan -> buildPlanResponse(plan, subscribedPlanIds))
                .collect(Collectors.toList());
    }
    
    public FitnessPlanResponse getPlanById(Long planId, Long userId) {
        FitnessPlan plan = planRepository.findById(planId)
                .orElseThrow(() -> new RuntimeException("Plan not found"));
        
        Set<Long> subscribedPlanIds = getSubscribedPlanIds(userId);
        
        return buildPlanResponse(plan, subscribedPlanIds);
    }
    
    public List<FitnessPlanResponse> getFeedPlans(Long userId) {
        List<FitnessPlan> plans = planRepository.findPlansByFollowedTrainers(userId);
        Set<Long> subscribedPlanIds = getSubscribedPlanIds(userId);
        
        return plans.stream()
                .map(plan -> buildPlanResponse(plan, subscribedPlanIds))
                .collect(Collectors.toList());
    }
    
    public List<FitnessPlanResponse> getSubscribedPlans(Long userId) {
        List<FitnessPlan> plans = planRepository.findSubscribedPlansByUserId(userId);
        
        return plans.stream()
                .map(plan -> buildPlanResponse(plan, Set.of(plan.getId())))
                .collect(Collectors.toList());
    }
    
    @Transactional
    public void subscribeToPlan(Long planId, Long userId) {
        FitnessPlan plan = planRepository.findById(planId)
                .orElseThrow(() -> new RuntimeException("Plan not found"));
        
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        if (user.getRole() != User.Role.USER) {
            throw new RuntimeException("Only users can subscribe to plans");
        }
        
        user.getSubscribedPlans().add(plan);
        userRepository.save(user);
    }
    
    @Transactional
    public void unsubscribeFromPlan(Long planId, Long userId) {
        FitnessPlan plan = planRepository.findById(planId)
                .orElseThrow(() -> new RuntimeException("Plan not found"));
        
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        user.getSubscribedPlans().remove(plan);
        userRepository.save(user);
    }
    
    private Set<Long> getSubscribedPlanIds(Long userId) {
        if (userId == null) {
            return Set.of();
        }
        
        return userRepository.findById(userId)
                .map(user -> user.getSubscribedPlans().stream()
                        .map(FitnessPlan::getId)
                        .collect(Collectors.toSet()))
                .orElse(Set.of());
    }
    
    private FitnessPlanResponse buildPlanResponse(FitnessPlan plan, Set<Long> subscribedPlanIds) {
        boolean isSubscribed = subscribedPlanIds != null && subscribedPlanIds.contains(plan.getId());
        
        return FitnessPlanResponse.builder()
                .id(plan.getId())
                .title(plan.getTitle())
                .description(plan.getDescription())
                .price(plan.getPrice())
                .duration(plan.getDuration())
                .trainerId(plan.getTrainer().getId())
                .trainerName(plan.getTrainer().getName())
                .trainerEmail(plan.getTrainer().getEmail())
                .createdAt(plan.getCreatedAt())
                .updatedAt(plan.getUpdatedAt())
                .isSubscribed(isSubscribed)
                .subscriberCount(plan.getSubscribers().size())
                .build();
    }
}
