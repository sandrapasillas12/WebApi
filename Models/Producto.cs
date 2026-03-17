
using System.ComponentModel.DataAnnotations;

namespace VeterinariaApi.Models
{
    public class Producto
    {
        [Key]
        public int IdItem { get; set; }
        public string Descripcion { get; set; } = string.Empty;
        public string Tipo { get; set; } = "Producto"; // Producto o Servicio
        public decimal PrecioActual { get; set; }
        public int StockActual { get; set; }
    }
}