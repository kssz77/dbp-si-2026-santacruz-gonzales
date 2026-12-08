const lista = document.getElementById('lista');
const formulario = document.getElementById('formulario');
// GET: obtiene y muestra los productos
async function cargarProductos() {
        const respuesta = await fetch('/productos');
        const productos = await respuesta.json();
        lista.innerHTML = '';
        productos.forEach(p => {
                const li = document.createElement('li');
                li.textContent = `${p.id} - ${p.nombre} - ${p.categoria}: $${p.precio}`;
                const botonEliminar = document.createElement('button');
                botonEliminar.type = 'button';
                botonEliminar.textContent = 'Eliminar';
                botonEliminar.addEventListener('click', async () => {
                        const respuesta = await fetch(`/productos/${p.id}`, {
                                method: 'DELETE'
                        });
                        if (!respuesta.ok) {
                                const resultado = await respuesta.json();
                                alert(resultado.error || 'No se pudo eliminar el producto');
                                return;
                        }
                        await cargarProductos();
                });
                li.appendChild(botonEliminar);
                lista.appendChild(li);
        });
}
// POST: envía el formulario a la API
formulario.addEventListener('submit', async (e) => {
        e.preventDefault();
        const respuesta = await fetch('/productos', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                        nombre: document.getElementById('nombre').value,
                        precio: document.getElementById('precio').value,
                        categoria: document.getElementById('categoria').value
                })
        });
        const resultado = await respuesta.json();
                if (!respuesta.ok) {
                        alert(resultado.error || 'No se pudo agregar el producto');
                        return;
                }
        formulario.reset();
        cargarProductos();
});
cargarProductos();