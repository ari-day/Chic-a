package com.chica.backend.service;

import com.chica.backend.model.Carrito;
import com.chica.backend.model.ItemCarrito;
import com.chica.backend.model.Producto;
import com.chica.backend.repository.CarritoRepository;
import com.chica.backend.repository.ProductoRepository;
import org.springframework.stereotype.Service;

@Service
public class CarritoService {

    private final CarritoRepository carritoRepository;
    private final ProductoRepository productoRepository;

    public CarritoService(CarritoRepository carritoRepository, ProductoRepository productoRepository) {
        this.carritoRepository = carritoRepository;
        this.productoRepository = productoRepository;
    }

    public Carrito getCarrito(String usuarioId) {
        return carritoRepository.findByUsuarioId(usuarioId).orElseGet(() -> {
            Carrito nuevo = new Carrito();
            nuevo.setUsuarioId(usuarioId);
            nuevo.setProductos(new java.util.ArrayList<>());
            return carritoRepository.save(nuevo);
        });
    }

    public Carrito addProducto(String usuarioId, ItemCarrito item) {
        Producto producto = productoRepository.findById(item.getProductoId())
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

        Carrito carrito = getCarrito(usuarioId);

        ItemCarrito itemExistente = carrito.getProductos().stream()
                .filter(p -> p.getProductoId().equals(item.getProductoId())
                        && p.getTalla().equals(item.getTalla())
                        && p.getColor().equals(item.getColor()))
                .findFirst()
                .orElse(null);

        if (itemExistente != null) {
            int nuevaCantidad = itemExistente.getCantidad() + item.getCantidad();

            if (nuevaCantidad > producto.getStock()) {
                throw new RuntimeException("Stock insuficiente. Solo hay " + producto.getStock() + " unidades disponibles");
            }
            itemExistente.setCantidad(nuevaCantidad);
        } else {
            if (item.getCantidad() > producto.getStock()) {
                throw new RuntimeException("Stock insuficiente. Solo hay " + producto.getStock() + " unidades disponibles");
            }
            carrito.getProductos().add(item);
        }

        return carritoRepository.save(carrito);
    }

    public Carrito updateProducto(String usuarioId, ItemCarrito item) {
        if (item.getProductoId() == null || item.getTalla() == null || item.getColor() == null) {
            throw new IllegalArgumentException("Producto, talla y color son requeridos");
        }
        Producto producto = productoRepository.findById(item.getProductoId())
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

        if (item.getCantidad() > producto.getStock()) {
            throw new RuntimeException("Stock insuficiente. Solo hay " + producto.getStock() + " unidades disponibles");
        }

        Carrito carrito = getCarrito(usuarioId);

        carrito.getProductos().removeIf(p ->
                item.getProductoId().equals(p.getProductoId()) &&
                        item.getTalla().equals(p.getTalla()) &&
                        item.getColor().equals(p.getColor())
        );


        carrito.getProductos().add(item);
        return carritoRepository.save(carrito);
    }

    public Carrito removeProducto(String usuarioId, String productoId, String talla, String color) {
        Carrito carrito = getCarrito(usuarioId);
        carrito.getProductos().removeIf(p -> p.getProductoId().equals(productoId)
                && p.getTalla().equals(talla)
                && p.getColor().equals(color));
        return carritoRepository.save(carrito);
    }

    public void clearCarrito(String usuarioId) {
        Carrito carrito = getCarrito(usuarioId);
        carrito.setProductos(new java.util.ArrayList<>());
        carritoRepository.save(carrito);
    }
}