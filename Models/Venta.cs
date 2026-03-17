using System.ComponentModel.DataAnnotations;

namespace VeterinariaApi.Models
{
    public class Venta
    {
        [Key]
        public int  IdVentas { get; set; }
        public int IdProducto { get; set; }
        public int CantidadVendida { get; set; }
        public decimal Subtotal { get; set; }
        public int IdEmpleados { get; set; }    
    }
}
