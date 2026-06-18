// Consigna 1 - Obtiene el id desde el query string de la URL (?id=X)
const params = new URLSearchParams(window.location.search);
const id = params.get('id');

async function cargarComponente() {
    const contenedor = document.getElementById('contenedor');

    if (!id) {
        contenedor.innerHTML = `<p class="estado error">No se proporcionó un id válido.</p>`;
        return;
    }

    try {
        const respuesta = await fetch(`/api/v1/componentes/${id}`);

        if (respuesta.redirected) {
            window.location.href = respuesta.url;
            return;
        }

        if (respuesta.status === 404) {
            contenedor.innerHTML = `<p class="estado error">Componente no encontrado.</p>`;
            return;
        }

        if (!respuesta.ok) {
            contenedor.innerHTML = `<p class="estado error">Error ${respuesta.status}: no se pudo cargar el componente.</p>`;
            return;
        }

        const componente = await respuesta.json();
        renderizarComponente(componente);

    } catch (error) {
        console.error('Error al obtener el componente:', error);
        contenedor.innerHTML = `<p class="estado error">Error de conexión con el servidor.</p>`;
    }
}

// Consigna 1 - Muestra los datos del componente en detalle
function renderizarComponente(c) {
    const contenedor = document.getElementById('contenedor');
    contenedor.innerHTML = `
        <div class="detalle">
            <h2>${c.nombre}</h2>
            <p>🔧 Tipo: <span>${c.tipo}</span></p>
            <p>💰 Precio: <span>$${c.precio.toLocaleString('es-AR')}</span></p>
            <p>📦 Stock: <span>${c.stock} unidades</span></p>
        </div>
    `;
}

cargarComponente();
