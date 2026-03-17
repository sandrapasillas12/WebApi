using System.ComponentModel.DataAnnotations;

namespace VeterinariaApi.Models
{
    public class Factura
    {
        [Key]
        public int idFactura { get; set; }
        public int IdDueno { get; set; }
        public int IdVentas { get; set; }
        public decimal TotalPagado { get; set; }
        public string MetodoDePago { get; set; }
        public DateTime FechaVenta { get; set; } = DateTime.Now;
    }
}
