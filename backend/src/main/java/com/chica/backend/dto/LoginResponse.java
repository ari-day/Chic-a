package com.chica.backend.dto;

import lombok.Data;

@Data
public class LoginResponse {
    private String userId;
    private String correo;
    private String rol;
}

