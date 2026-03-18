using Microsoft.AspNetCore.Mvc;
using VeterinariaApi.Data;
using VeterinariaApi.Models;

[ApiController]
[Route("api/[controller]")]
public class FacturasController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public FacturasController(ApplicationDbContext context)
    {
        _context = context;
    }

    [HttpPost]
    public async Task<ActionResult> CrearFactura(Factura factura, int idProducto, int cantidadACobrar)
    {
        // 1. Buscamos el producto en el inventario
        var producto = await _context.Productos.FindAsync(idProducto);

        if (producto == null) return NotFound("Producto no encontrado");

        // 2. Verificamos si hay suficiente stock
        if (producto.StockActual < cantidadACobrar)
        {
            return BadRequest("No hay suficiente stock para realizar la venta.");
        }

        // 3. Restamos del inventario
        producto.StockActual -= cantidadACobrar;

        // 4. Guardamos la factura
        _context.Facturas.Add(factura);

        await _context.SaveChangesAsync();

        return Ok(new { mensaje = "Venta realizada y stock actualizado", nuevoStock = producto.StockActual });
    }
}