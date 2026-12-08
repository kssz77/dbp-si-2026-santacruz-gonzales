const express = require('express');
const app = express();
const PORT = 3000;
//primera ruta
app.get('/mensaje',(req,res) =>{
        res.json({
                mensaje: 'Hola desde el servidor'
        });
}); 
//segunda ruta
app.get('/segundaRuta',(req,res) =>{
        res.json({
                Estudiante: 'Kevin Santiago Santacruz Zambrano',
                Materia: 'Desarrollo basado en plataformas'
        });
});
app.listen(PORT,() =>{
        console.log(`Servidor ejecutándose en
                http://localhost:${PORT}`);
});

