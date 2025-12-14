package com.fitplanhub.service;

import com.fitplanhub.dto.TrainerResponse;
import com.fitplanhub.model.User;
import com.fitplanhub.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class UserService {
    
    @Autowired
    private UserRepository userRepository;
    
    public List<TrainerResponse> getAllTrainers(Long currentUserId) {
        List<User> trainers = userRepository.findAllTrainers();
        Set<Long> followedTrainerIds = getFollowedTrainerIds(currentUserId);
        
        return trainers.stream()
                .map(trainer -> buildTrainerResponse(trainer, followedTrainerIds))
                .collect(Collectors.toList());
    }
    
    public TrainerResponse getTrainerById(Long trainerId, Long currentUserId) {
        User trainer = userRepository.findById(trainerId)
                .orElseThrow(() -> new RuntimeException("Trainer not found"));
        
        if (trainer.getRole() != User.Role.TRAINER) {
            throw new RuntimeException("User is not a trainer");
        }
        
        Set<Long> followedTrainerIds = getFollowedTrainerIds(currentUserId);
        
        return buildTrainerResponse(trainer, followedTrainerIds);
    }
    
    public List<TrainerResponse> getFollowedTrainers(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Set<Long> followedTrainerIds = user.getFollowedTrainers().stream()
                .map(User::getId)
                .collect(Collectors.toSet());
        
        return user.getFollowedTrainers().stream()
                .map(trainer -> buildTrainerResponse(trainer, followedTrainerIds))
                .collect(Collectors.toList());
    }
    
    @Transactional
    public void followTrainer(Long trainerId, Long userId) {
        User trainer = userRepository.findById(trainerId)
                .orElseThrow(() -> new RuntimeException("Trainer not found"));
        
        if (trainer.getRole() != User.Role.TRAINER) {
            throw new RuntimeException("User is not a trainer");
        }
        
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        if (user.getRole() != User.Role.USER) {
            throw new RuntimeException("Only users can follow trainers");
        }
        
        user.getFollowedTrainers().add(trainer);
        userRepository.save(user);
    }
    
    @Transactional
    public void unfollowTrainer(Long trainerId, Long userId) {
        User trainer = userRepository.findById(trainerId)
                .orElseThrow(() -> new RuntimeException("Trainer not found"));
        
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        user.getFollowedTrainers().remove(trainer);
        userRepository.save(user);
    }
    
    private Set<Long> getFollowedTrainerIds(Long userId) {
        if (userId == null) {
            return Set.of();
        }
        
        return userRepository.findById(userId)
                .map(user -> user.getFollowedTrainers().stream()
                        .map(User::getId)
                        .collect(Collectors.toSet()))
                .orElse(Set.of());
    }
    
    private TrainerResponse buildTrainerResponse(User trainer, Set<Long> followedTrainerIds) {
        boolean isFollowing = followedTrainerIds.contains(trainer.getId());
        List<User> followers = userRepository.findFollowersByTrainerId(trainer.getId());
        
        return TrainerResponse.builder()
                .id(trainer.getId())
                .name(trainer.getName())
                .email(trainer.getEmail())
                .planCount(trainer.getFitnessPlans().size())
                .followerCount(followers.size())
                .isFollowing(isFollowing)
                .build();
    }
}
