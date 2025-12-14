package com.fitplanhub.repository;

import com.fitplanhub.model.FitnessPlan;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FitnessPlanRepository extends JpaRepository<FitnessPlan, Long> {
    List<FitnessPlan> findByTrainerId(Long trainerId);
    
    @Query("SELECT DISTINCT p FROM FitnessPlan p WHERE p.trainer.id IN " +
           "(SELECT t.id FROM User u JOIN u.followedTrainers t WHERE u.id = :userId)")
    List<FitnessPlan> findPlansByFollowedTrainers(@Param("userId") Long userId);
    
    @Query("SELECT p FROM FitnessPlan p JOIN p.subscribers s WHERE s.id = :userId")
    List<FitnessPlan> findSubscribedPlansByUserId(@Param("userId") Long userId);
}
