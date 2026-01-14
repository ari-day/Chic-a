package com.chica.backend.service;

import com.chica.backend.model.Producto;
import com.chica.backend.repository.ProductoRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductoService {

    private final ProductoRepository repo;

    public ProductoService(ProductoRepository repo) {
        this.repo = repo;
    }

    public List<Producto> listar() {
        return repo.findAll();
    }

    public Producto porId(String id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado con ID: " + id));
    }

    public List<Producto> porCategoria(String categoria) {
        return repo.findByCategoria(categoria);
    }

    public Producto crear(Producto p) {
        return repo.save(p);
    }

    public Producto editar(String id, Producto p) {
        p.setId(id);
        return repo.save(p);
    }

    public void eliminar(String id) {
        repo.deleteById(id);
    }

    public List<Producto> stockBajo() {
        return repo.findByStockLessThan(8);
    }
}