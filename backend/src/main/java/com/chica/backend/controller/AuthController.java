package com.chica.backend.controller;

import com.chica.backend.dto.LoginRequest;
import com.chica.backend.dto.LoginResponse;
import com.chica.backend.model.Usuario;
import com.chica.backend.repository.UsuarioRepository;
import com.chica.backend.service.UsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class AuthController {

    private UsuarioService usuarioService;

    @PostMapping("/register")
    public Usuario register(@RequestBody Usuario usuario) {
        return usuarioService.registrar(usuario);
    }

    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest request) {

        Usuario usuario = usuarioService.login(
                request.getCorreo(),
                request.getPassword()
        );

        LoginResponse response = new LoginResponse();
        response.setUserId(usuario.getId());
        response.setCorreo(usuario.getCorreo());
        response.setRol(usuario.getRol());

        return response;
    }
}