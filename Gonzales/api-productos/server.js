const express = require('express');
const app = express();
const PORT = 3000;
// Permite recibir datos en formato JSON
app.use(express.json());
// Publica los archivos de la carpeta public
app.use(express.static('public'));
// "Base de datos" temporal
let productos = [
        { id: 1, nombre: 'Laptop', precio: 850, categoria: 'tecnologico' },
        { id: 2, nombre: 'Mouse', precio: 15, categoria: 'tecnologico' },
        { id: 3, nombre: 'Teclado', precio: 25, categoria: 'tecnologico' }
];
let siguienteId = 4;

// Listar todos los productos
app.get('/productos', (req, res) => {
        res.json(productos);
});
// Buscar productos por nombre
app.get('/buscar', (req, res) => {
        const nombre = req.query.nombre;
        if (typeof nombre !== 'string' || !nombre.trim()) {
                return res.status(400)
                        .json({ error: 'El parámetro nombre es obligatorio' });
        }
        const termino = nombre.trim().toLowerCase();
        const encontrados = productos.filter(p =>
                p.nombre.toLowerCase().includes(termino)
        );
        res.json(encontrados);
});
// Obtener un producto por su id
app.get('/productos/:id', (req, res) => {
        const id = Number(req.params.id);
        const producto = productos.find(p => p.id === id);
        if (!producto) {
                return res.status(404)
                        .json({ error: 'Producto no encontrado' });
        }
        res.json(producto);
});

// Crear un producto nuevo
app.post('/productos', (req, res) => {
        const { nombre, precio, categoria } = req.body;
        if (!nombre || !categoria || precio === undefined) {
                return res.status(400).json({
                        error: 'Nombre, categoría y precio son obligatorios'
                });
        }
        const precioNumerico = Number(precio);
        if (!Number.isFinite(precioNumerico) || precioNumerico < 0) {
                return res.status(400).json({
                        error: 'El precio debe ser un número válido y no negativo'
                });
        }
        const nuevo = {
                id: siguienteId++,
                nombre,
                precio: Number(precio),
                categoria
        };
        productos.push(nuevo);
        res.status(201).json(nuevo);
});

// Actualizar un producto
app.put('/productos/:id', (req, res) => {
        const id = Number(req.params.id);
        const producto = productos.find(p => p.id === id);
        if (!producto) {
                return res.status(404)
                        .json({ error: 'Producto no encontrado' });
        }
        const { nombre, precio, categoria } = req.body;
        if (nombre !== undefined) producto.nombre = nombre;

        if (precio !== undefined) {
                const precioNumerico = Number(precio);
                if (precio === null || precio === '' ||
                        !Number.isFinite(precioNumerico) || precioNumerico < 0) {
                        return res.status(400).json({
                                error: 'El precio debe ser un número válido y no negativo'
                        });
                }
                producto.precio = precioNumerico;
        }
        if (categoria !== undefined) producto.categoria = categoria;
        res.json(producto);
});

// Eliminar un producto
app.delete('/productos/:id', (req, res) => {
        const id = Number(req.params.id);
        const existe = productos.some(p => p.id === id);
        if (!existe) {
                return res.status(404)
                        .json({ error: 'Producto no encontrado' });
        }
        productos = productos.filter(p => p.id !== id);
        res.json({ mensaje: 'Producto eliminado' });
});

// Aquí se agregarán las rutas (Partes 2 a 4)
app.listen(PORT, () => {
        console.log(`Servidor en http://localhost:${PORT}`);
});