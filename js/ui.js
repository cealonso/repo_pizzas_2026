
import { filtrarPorNombre } from './core/products.js';

// ============================================================
// ui.js: todo lo que se dibuja en pantalla (galería y modal).
// ============================================================

// ============================================================
// FUNCIÓN: abrirModal(pizza)
// Recibe un objeto pizza y llama a Swal.fire() de SweetAlert2.
// La librería se encarga del overlay, el cierre con Escape,
// el responsive y el diseño — nosotros solo pasamos los datos.
// ============================================================


export function abrirModal(pizza) {
    Swal.fire({
        title: pizza.nombre.toUpperCase(),
        // html nos permite armar el contenido interno del modal
        html: `
                    <img src="${pizza.imagen}"
                         alt="${pizza.nombre}"
                         style="width:100%; border-radius:8px; margin-bottom:12px">
                    <p style="color:#555; font-size:1rem; margin-bottom:12px">
                        ${pizza.descripcion}
                    </p>
                    <p style="color:#135D76; font-size:2rem; font-weight:bold; margin:0">
                        $ ${pizza.precio.toLocaleString('es-AR')}
                    </p>
                `,

        confirmButtonText: 'Cerrar',
        confirmButtonColor: '#0D7139',

        width: '500px',
    });
}

// Recibe la lista de pizzas y las dibuja en la galería.
export function renderizarGaleria(productos) {
    const gallery = document.querySelector('.gallery');
    gallery.innerHTML = '';

    productos.forEach(pizza => {
        const li = document.createElement('li');
        li.innerHTML = `
        <div class="box">
          <figure>
            <img src="${pizza.imagen}" alt="${pizza.nombre}" class="img-clickeable"/>
            <figcaption>
              <h3>${pizza.nombre}</h3>
              <p>$ ${pizza.precio.toLocaleString('es-AR')}</p>
              <time>${pizza.fecha}</time>
            </figcaption>
          </figure>
          <button class="button" value="${pizza.id}" data-price="${pizza.precio}">
            Añadir al carrito <i class="fa-solid fa-cart-shopping"></i>
          </button>
        </div>`;

        // Abrir el modal al hacer clic en la imagen
        const img = li.querySelector('.img-clickeable');
        img.addEventListener('click', () => abrirModal(pizza));

        gallery.appendChild(li);
    });
}


// Activa el buscador: filtra y vuelve a dibujar la galería mientras se escribe.
export function configurarBuscador(productosOriginales) {
    const inputBuscar = document.querySelector('#input-search');

    inputBuscar.addEventListener('input', (e) => {
        renderizarGaleria(filtrarPorNombre(productosOriginales, e.target.value));
    });
}

