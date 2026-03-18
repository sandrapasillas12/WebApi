<template>
    <div class="contenedor-principal" style="background-color: var(--fondo-beige); min-height: 100vh;">
        <header style="background-color: var(--verde-uvne); color: white; padding: 15px; display: flex; justify-content: space-between; align-items: center;">
            <div style="display: flex; align-items: center;">
                <img src="@/assets/img/logo.jpg" alt="Logo" style="height: 50px; margin-right: 50px;"> <h2>VETERINARIA</h2>
                <img src="@/assets/img/Usuario_icono.png" alt="Logo de usuario" style="height: 10px;">
            </div>
            <div style="text-align: right;">
                <p style="margin: 0;">Sandra Pasillas</p> <small>16/03/2026</small>
            </div>
        </header>

        <div style="display: flex; padding: 20px;">
            <div style="flex: 2;">
                <input type="text" placeholder="Buscar producto..." style="width: 100%; padding: 10px; border-radius: 20px; border: 1px solid var(--dorado-uvne); margin-bottom: 20px;">

                <div class="grid-modulos">
                    <button class="card" style="background-color: #EF5350;">Desparasitación</button>
                    <button class="card" style="background-color: #FFCA28;">Consulta General</button>
                    <button class="card" style="background-color: #42A5F5;">Gatos</button>
                    <button class="card" style="background-color: #42A5F5;">Perros</button>
                    <button class="card" style="background-color: #FFCA28;">Medicamentos</button>
                </div>
            </div>

            <div style="flex: 1; background: white; margin-left: 20px; padding: 15px; border-radius: 10px; border: 1px solid #ddd;">
                <h3>Detalle de Venta</h3>
                <table style="width: 100%;">
                    <thead>
                        <tr><th>Prod</th><th>Cant</th><th>Sub</th></tr>
                    </thead>
                    <tbody>
                    </tbody>
                </table>

                <div style="margin-top: 30px; border-top: 2px solid #eee;">
                    <h4>Total a pagar: $0.00</h4>
                    <button style="background-color: #4CAF50; color: white; width: 100%; padding: 10px; border: none; border-radius: 5px;">PAGO</button>
                    <button style="background-color: #C5A059; color: white; width: 100%; padding: 10px; border: none; margin-top: 5px;">Imprimir factura</button>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
    .card {
        height: 100px;
        border: none;
        border-radius: 15px;
        color: white;
        font-weight: bold;
        cursor: pointer;
    }
</style>