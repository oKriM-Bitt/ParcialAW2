// Consigna 2 - Ejecuta el procedimiento al hacer click en el botón
document.getElementById('btn-calcular').addEventListener('click', async () => {
    const resultado = document.getElementById('resultado');
    const mensaje = document.getElementById('mensaje');
    const total = document.getElementById('total');

    try {
        const respuesta = await fetch('/api/v1/calcular-inventario');

        if (respuesta.redirected) {
            window.location.href = respuesta.url;
            return;
        }

        if (!respuesta.ok) {
            resultado.className = 'resultado error';
            resultado.style.display = 'block';
            mensaje.textContent = `Error ${respuesta.status}: no se pudo ejecutar el procedimiento.`;
            total.textContent = '';
            return;
        }

        const datos = await respuesta.json();

        // Muestra el resultado con éxito
        resultado.className = 'resultado exito';
        resultado.style.display = 'block';
        mensaje.textContent = datos.mensaje;
        total.textContent = `Total: $${datos.total_pesos.toLocaleString('es-AR')}`;

    } catch (error) {
        console.error('Error al ejecutar el procedimiento:', error);
        resultado.className = 'resultado error';
        resultado.style.display = 'block';
        mensaje.textContent = 'Error de conexión con el servidor.';
        total.textContent = '';
    }
});
