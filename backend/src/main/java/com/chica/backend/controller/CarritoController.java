package com.chica.backend.controller;

import com.chica.backend.model.Carrito;
import com.chica.backend.model.ItemCarrito;
import com.chica.backend.service.CarritoService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/carrito")
@CrossOrigin("*")
public class CarritoController {

    private final CarritoService carritoService;

    public CarritoController(CarritoService carritoService) {
        this.carritoService = carritoService;
    }


    @GetMapping("/{usuarioId}")
    public Carrito getCarrito(@PathVariable String usuarioId) {
        return carritoService.getCarrito(usuarioId);
    }

    @PostMapping("/{usuarioId}")
    public ResponseEntity<?> addProducto(@PathVariable String usuarioId, @RequestBody ItemCarrito item) {
        try {
            Carrito carrito = carritoService.addProducto(usuarioId, item);
            return ResponseEntity.ok(carrito);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @PutMapping("/{usuarioId}")
    public ResponseEntity<?> updateProducto(@PathVariable String usuarioId, @RequestBody ItemCarrito item) {
        try {
            Carrito carrito = carritoService.updateProducto(usuarioId, item);
            return ResponseEntity.ok(carrito);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage());
        }
    }

    @DeleteMapping("/{usuarioId}")
    public Carrito removeProducto(@PathVariable String usuarioId, @RequestParam String productoId, @RequestParam String talla, @RequestParam String color) {
        return carritoService.removeProducto(usuarioId, productoId, talla, color);
    }

    @DeleteMapping("/clear/{usuarioId}")
    public void clearCarrito(@PathVariable String usuarioId) {
        carritoService.clearCarrito(usuarioId);
    }
}