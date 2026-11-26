// ============================================================
// api.js: todo lo que tiene que ver con pedir datos al servidor.
// No sabe nada del DOM ni del carrito.
// ============================================================
export async function obtenerProductos() {
    const response = await fetch('products.json');
    const data = await response.json();
    return data;
}
 