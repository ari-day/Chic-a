package com.chica.backend.service;


import com.chica.backend.model.Usuario;
import com.chica.backend.repository.UsuarioRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UsuarioService {

    private final UsuarioRepository repo;
    private final PasswordEncoder encoder;

    public UsuarioService(UsuarioRepository repo) {
        this.repo = repo;
        this.encoder = new BCryptPasswordEncoder();
    }

    public Usuario registrar(Usuario u) {

        if (repo.findByCorreo(u.getCorreo()).isPresent()) {
            throw new RuntimeException("Correo ya registrado");
        }

        u.setPassword(encoder.encode(u.getPassword()));
        u.setRol("USER");
        u.setPrimeraCompra(true);

        return repo.save(u);
    }

    public Usuario login(String correo, String password) {

        Usuario u = repo.findByCorreo(correo)
                .orElseThrow(() -> new RuntimeException("Usuario no existe"));

        if (!encoder.matches(password, u.getPassword())) {
            throw new RuntimeException("Contraseña incorrecta");
        }

        return u;
    }
}
