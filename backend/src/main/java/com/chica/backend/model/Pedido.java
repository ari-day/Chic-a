package com.chica.backend.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.List;

@Document(collection = "pedidos")
@Data
public class Pedido {

    @Id
    private String id;

    private String usuarioId;
    private List<ItemPedido> items;
    private double total;
    private boolean descuentoAplicado;

    private String direccion;
    private String ciudad;
    private String telefono;

    private LocalDateTime fecha;
}
