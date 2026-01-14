package com.chica.backend.model;

import lombok.Data;

@Data
public class ItemPedido {
    private String productoId;
    private String nombreProducto;
    private String imagen;
    private double precio;
    private int cantidad;
    private String talla;
    private String color;
}