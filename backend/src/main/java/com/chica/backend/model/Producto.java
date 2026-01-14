package com.chica.backend.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.Data;

import java.util.List;

@Document(collection = "productos")
@Data
public class Producto {

    @Id
    private String id;

    private String nombre;
    private String categoria;
    private double precio;
    private int stock;

    private List<String> tallas;
    private List<String> colores;
    private String imagenUrl;
}