const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Datos de ejemplo
let bancos = [
    {
        id: 1,
        nombre: "Banco Popular",
        personas: [
            { id: 1, nombre: "Juan" },
            { id: 2, nombre: "Maria" }
        ]
    },
    {
        id: 2,
        nombre: "Banco BHD",
        personas: [
            { id: 1, nombre: "Pedro" }
        ]
    }
];

// =====================
// GET
// =====================

// Lista todos los bancos
app.get('/banco', (req, res) => {
    res.json(bancos);
});

// Lista un banco específico
app.get('/banco/:id', (req, res) => {
    const banco = bancos.find(b => b.id == req.params.id);
    res.json(banco);
});

// Lista todas las personas de un banco
app.get('/banco/:id/personas', (req, res) => {
    const banco = bancos.find(b => b.id == req.params.id);
    res.json(banco ? banco.personas : []);
});

// Lista una persona específica
app.get('/banco/:id/personas/:pid', (req, res) => {
    const banco = bancos.find(b => b.id == req.params.id);
    if (!banco) return res.send("Banco no encontrado");

    const persona = banco.personas.find(p => p.id == req.params.pid);
    res.json(persona);
});

// =====================
// POST
// =====================

// Agregar banco
app.post('/banco', (req, res) => {
    const nuevoBanco = {
        id: bancos.length + 1,
        nombre: req.body.nombre,
        personas: []
    };

    bancos.push(nuevoBanco);
    res.json(nuevoBanco);
});

// Agregar persona a un banco
app.post('/banco/:id/personas', (req, res) => {
    const banco = bancos.find(b => b.id == req.params.id);

    if (!banco) return res.send("Banco no encontrado");

    const nuevaPersona = {
        id: banco.personas.length + 1,
        nombre: req.body.nombre
    };

    banco.personas.push(nuevaPersona);
    res.json(nuevaPersona);
});

// =====================
// PUT
// =====================

// Actualizar persona
app.put('/banco/:id/personas/:pid', (req, res) => {
    const banco = bancos.find(b => b.id == req.params.id);
    if (!banco) return res.send("Banco no encontrado");

    const persona = banco.personas.find(p => p.id == req.params.pid);
    if (!persona) return res.send("Persona no encontrada");

    persona.nombre = req.body.nombre;
    res.json(persona);
});

// =====================
// DELETE
// =====================

// Eliminar persona
app.delete('/banco/:id/personas/:pid', (req, res) => {
    const banco = bancos.find(b => b.id == req.params.id);
    if (!banco) return res.send("Banco no encontrado");

    banco.personas = banco.personas.filter(p => p.id != req.params.pid);
    res.send("Persona eliminada");
});

// =====================
// Servidor
// =====================

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});