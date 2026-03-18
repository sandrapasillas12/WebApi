using System.ComponentModel.DataAnnotations; // <--- ESTA LÍNEA ES OBLIGATORIA

namespace VeterinariaApi.Models
{
    public class Factura
    {
        [Key] // <--- Esto ahora sí brillará en azul o color clave
        public int Id { get; set; }

        public int IdDueno { get; set; }
        public int IdVentas { get; set; }
        public decimal TotalPagado { get; set; }
        public string MetodoDePago { get; set; }
        public DateTime FechaVenta { get; set; } = DateTime.Now;
    }
}