package com.example.user_service.dto;

import lombok.*;
import jakarta.validation.constraints.*;

@Data
public class SignupRequest {

    @NotBlank
    private String name;

    @Email @NotBlank
    private String email;

    @NotBlank
    private String password;
}