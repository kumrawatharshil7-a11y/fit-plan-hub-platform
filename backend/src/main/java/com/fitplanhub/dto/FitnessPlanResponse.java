package com.fitplanhub.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
public class FitnessPlanResponse {
    private Long id;
    private String title;
    private String description;
    private BigDecimal price;
    private Integer duration;
    private Long trainerId;
    private String trainerName;
    private String trainerEmail;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private Boolean isSubscribed;
    private Integer subscriberCount;
}
