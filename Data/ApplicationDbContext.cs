using Microsoft.EntityFrameworkCore;
using VeterinariaApi.Models;
using VeterinariaApi.Models;

namespace VeterinariaApi.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }

        public DbSet<Producto> Productos { get; set; }
        // Aquí agregarías DbSet para Mascota, Ventas, etc.
        public DbSet<Venta> Ventas { get; set; }

        public DbSet<Factura> Facturas { get; set; }

    }

    public class Factura
    {
        public required DbSet<Factura> Facturas { get; set; }
    }
}