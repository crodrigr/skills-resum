const contenedor = document.getElementById('publicaciones');
const mensaje = document.getElementById('mensaje');
const buscar = document.getElementById('buscar');

const URL = 'https://jsonplaceholder.typicode.com/posts';


async function cargarPublicaciones() {

    try {

        mensaje.textContent = 'Cargando publicaciones...';

        const respuesta = await fetch(URL);

        if (!respuesta.ok) {
            throw new Error('Error al consultar la API');
        }

        const publicaciones = await respuesta.json();

        mostrarPublicaciones(publicaciones);

        mensaje.textContent =
            `Se encontraron ${publicaciones.length} publicaciones`;

    } catch (error) {

        mensaje.textContent = error.message;
        console.error(error);

    }
}


function mostrarPublicaciones(lista) {

    contenedor.innerHTML = '';

    lista.forEach(publicacion => {

        const tarjeta = document.createElement('article');

        tarjeta.className = 'tarjeta';

        tarjeta.innerHTML = `
            <h3>${publicacion.title}</h3>
            <p>${publicacion.body}</p>
            <small>Usuario: ${publicacion.userId}</small>
            <br><br>
            <button onclick="verDetalle(${publicacion.id})">
                Ver detalle
            </button>
        `;

        contenedor.appendChild(tarjeta);

    });

}


async function buscarPublicaciones() {

    const termino = buscar.value.toLowerCase().trim();

    try {

        const respuesta = await fetch(URL);

        const publicaciones = await respuesta.json();

        const resultado = publicaciones.filter(publicacion =>
            publicacion.title.toLowerCase().includes(termino)
        );

        mostrarPublicaciones(resultado);

        mensaje.textContent =
            `Resultados encontrados: ${resultado.length}`;

    } catch (error) {

        mensaje.textContent = 'No fue posible realizar la búsqueda';

    }
}


async function verDetalle(id) {

    try {

        const respuesta = await fetch(`${URL}/${id}`);

        if (!respuesta.ok) {
            throw new Error('Publicación no encontrada');
        }

        const publicacion = await respuesta.json();

        alert(`
            ID: ${publicacion.id}

            Título: ${publicacion.title}

            Contenido: ${publicacion.body}
        `);

    } catch (error) {

        alert(error.message);

    }
}



document.getElementById('btnCargar')
    .addEventListener('click', cargarPublicaciones);

document.getElementById('btnBuscar')
    .addEventListener('click', buscarPublicaciones);

// Cargar publicaciones al iniciar la página
cargarPublicaciones();

