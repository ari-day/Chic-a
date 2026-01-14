package com.chica.backend.controller;

import com.chica.backend.model.Pedido;
import com.chica.backend.service.PedidoService;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/pedidos")
@CrossOrigin("*")
public class PedidoController {

    private final PedidoService pedidoService;

    public PedidoController(PedidoService pedidoService) {
        this.pedidoService = pedidoService;
    }

    @PostMapping
    public Pedido crearPedido(@RequestBody Pedido pedido) {
        return pedidoService.crearPedido(pedido);
    }

    @GetMapping("/usuario/{usuarioId}")
    public List<Pedido> getPedidosUsuario(@PathVariable String usuarioId) {
        return pedidoService.getPedidosUsuario(usuarioId);
    }

    @GetMapping("/{pedidoId}")
    public Pedido getPedido(@PathVariable String pedidoId) {
        return pedidoService.getPedido(pedidoId);
    }

    @GetMapping("/usuario/{usuarioId}/es-primera-compra")
    public Map<String, Boolean> verificarPrimeraCompra(@PathVariable String usuarioId) {
        Map<String, Boolean> response = new HashMap<>();
        response.put("primeraCompra", pedidoService.esPrimeraCompra(usuarioId));
        return response;
    }
}