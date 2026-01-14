package com.chica.backend.controller;

import com.chica.backend.model.Producto;
import com.chica.backend.service.ProductoService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/productos")
@CrossOrigin("*")
public class ProductoController {

    private ProductoService productoService;

    @GetMapping
    public List<Producto> listar() {
        return productoService.listar();
    }

    @GetMapping("/categoria/{categoria}")
    public List<Producto> porCategoria(@PathVariable String categoria) {
        return productoService.porCategoria(categoria);
    }

    @GetMapping("/{id}")
    public Producto porId(@PathVariable String id) {
        return productoService.porId(id);
    }

    //Admin
    @PostMapping
    public Producto crear(@RequestBody Producto producto) {
        return productoService.crear(producto);
    }

    @PutMapping("/{id}")
    public Producto editar(@PathVariable String id, @RequestBody Producto producto) {
        return productoService.editar(id, producto);
    }

    @DeleteMapping("/{id}")
    public void eliminar(@PathVariable String id) {
        productoService.eliminar(id);
    }

    @GetMapping("/stock-bajo")
    public List<Producto> stockBajo() {
        return productoService.stockBajo();
    }
}