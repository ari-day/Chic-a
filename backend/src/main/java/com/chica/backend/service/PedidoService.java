package com.chica.backend.service;

import com.chica.backend.model.Pedido;
import com.chica.backend.model.Producto;
import com.chica.backend.model.Usuario;
import com.chica.backend.repository.PedidoRepository;
import com.chica.backend.repository.ProductoRepository;
import com.chica.backend.repository.UsuarioRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class PedidoService {

    private final PedidoRepository pedidoRepository;
    private final ProductoRepository productoRepository;
    private final UsuarioRepository usuarioRepository;

    public PedidoService(PedidoRepository pedidoRepository, ProductoRepository productoRepository, UsuarioRepository usuarioRepository) {
        this.pedidoRepository = pedidoRepository;
        this.productoRepository = productoRepository;
        this.usuarioRepository = usuarioRepository;
    }

    public Pedido crearPedido(Pedido pedido) {
        pedido.setFecha(LocalDateTime.now());

        Usuario usuario = usuarioRepository.findById(pedido.getUsuarioId())
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        if (usuario.isPrimeraCompra()) {
            double descuento = pedido.getTotal() * 0.20;
            pedido.setTotal(pedido.getTotal() - descuento);
            pedido.setDescuentoAplicado(true);

            usuario.setPrimeraCompra(false);
            usuarioRepository.save(usuario);
        }

        pedido.getItems().forEach(item -> {
            Producto producto = productoRepository.findById(item.getProductoId())
                    .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

            if (producto.getStock() < item.getCantidad()) {
                throw new RuntimeException("Stock insuficiente para " + producto.getNombre());
            }

            producto.setStock(producto.getStock() - item.getCantidad());
            productoRepository.save(producto);
        });

        return pedidoRepository.save(pedido);
    }

    public boolean esPrimeraCompra(String usuarioId) {
        Usuario usuario = usuarioRepository.findById(usuarioId)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));
        return usuario.isPrimeraCompra();
    }

    public List<Pedido> getPedidosUsuario(String usuarioId) {
        return pedidoRepository.findByUsuarioId(usuarioId);
    }

    public Pedido getPedido(String pedidoId) {
        return pedidoRepository.findById(pedidoId)
                .orElseThrow(() -> new RuntimeException("Pedido no encontrado"));
    }
}