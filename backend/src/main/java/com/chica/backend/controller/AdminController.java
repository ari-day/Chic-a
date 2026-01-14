package com.chica.backend.controller;

import com.chica.backend.model.ItemPedido;
import com.chica.backend.model.Pedido;
import com.chica.backend.repository.PedidoRepository;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin("*")
public class AdminController {

    private final PedidoRepository pedidoRepository;

    public AdminController(PedidoRepository pedidoRepository) {
        this.pedidoRepository = pedidoRepository;
    }

    @GetMapping("/estadisticas")
    public Map<String, Object> getEstadisticas() {
        List<Pedido> pedidos = pedidoRepository.findAll();

        double totalVentas = pedidos.stream()
                .mapToDouble(Pedido::getTotal)
                .sum();

        Map<String, Integer> ventasPorProducto = new HashMap<>();
        for (Pedido pedido : pedidos) {
            for (ItemPedido item : pedido.getItems()) {
                ventasPorProducto.merge(item.getNombreProducto(), item.getCantidad(), Integer::sum);
            }
        }

        String productoMasVendido = ventasPorProducto.isEmpty() ? "N/A" :
                Collections.max(ventasPorProducto.entrySet(), Map.Entry.comparingByValue()).getKey();

        int cantidadMasVendido = ventasPorProducto.isEmpty() ? 0 :
                Collections.max(ventasPorProducto.entrySet(), Map.Entry.comparingByValue()).getValue();

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalVentas", totalVentas);
        stats.put("totalPedidos", pedidos.size());
        stats.put("productoMasVendido", productoMasVendido);
        stats.put("cantidadMasVendido", cantidadMasVendido);

        return stats;
    }

    @GetMapping("/pedidos")
    public List<Pedido> getAllPedidos() {
        return pedidoRepository.findAll().stream()
                .sorted((a, b) -> b.getFecha().compareTo(a.getFecha()))
                .collect(Collectors.toList());
    }
}