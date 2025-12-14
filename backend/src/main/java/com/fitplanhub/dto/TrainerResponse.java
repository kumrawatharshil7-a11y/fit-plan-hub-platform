package com.fitplanhub.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
@AllArgsConstructor
public class TrainerResponse {
    private Long id;
    private String name;
    private String email;
    private Integer planCount;
    private Integer followerCount;
    private Boolean isFollowing;
}
