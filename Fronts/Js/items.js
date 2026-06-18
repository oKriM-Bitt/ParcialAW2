// Consigna 1 - Fetch a la API para obtener todos los componentes
// La cookie JWT se envía automáticamente por ser el mismo origen
async function cargarComponentes() {
    const contenedor = document.getElementById('contenedor');

    try {
        const respuesta = await fetch('/api/v1/componentes');

        // Si el servidor redirigió (token inválido o expirado) mandamos al login
        if (respuesta.redirected) {
            window.location.href = respuesta.url;
            return;
        }

        if (!respuesta.ok) {
            contenedor.innerHTML = `<p class="estado error">Error ${respuesta.status}: no se pudieron cargar los componentes.</p>`;
            return;
        }

        const componentes = await respuesta.json();
        renderizarComponentes(componentes);

    } catch (error) {
        console.error('Error al obtener los componentes:', error);
        contenedor.innerHTML = `<p class="estado error">Error de conexión con el servidor.</p>`;
    }
}

// Consigna 1 - Genera las cards y usa query string ?id= para enlazar al detalle
function renderizarComponentes(componentes) {
    const contenedor = document.getElementById('contenedor');

    if (componentes.length === 0) {
        contenedor.innerHTML = `<p class="estado">No hay componentes cargados.</p>`;
        return;
    }

    contenedor.innerHTML = componentes.map((c) => `
        <div class="card">
            <h2>${c.nombre}</h2>
            <p>🔧 Tipo: ${c.tipo}</p>
            <p>💰 Precio: $${c.precio.toLocaleString('es-AR')}</p>
            <p>📦 Stock: ${c.stock} unidades</p>
            <a href="/item?id=${c.id}" class="ver-detalle">Ver detalle →</a>
        </div>
    `).join('');
}

cargarComponentes();
