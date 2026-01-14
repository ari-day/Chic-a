package com.chica.backend.model;

import lombok.Data;

import java.util.List;

@Data
public class ItemCarrito {
    private String productoId;
    private String nombre;
    private String imagen;
    private String talla;
    private String color;
    private int cantidad;
    private double precio;

    private List<String> tallasDisponibles;
    private List<String> coloresDisponibles;
}