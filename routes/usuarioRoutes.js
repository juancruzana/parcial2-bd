// routes/usuarioRoutes.js
const express = require('express');
const usuarioController = require('../controllers/usuarioController');
const { protegerRuta, restringirA } = require('../middleware/authMiddleware');

const router = express.Router();

// Rutas de Autenticación (Públicas)
// POST /api/usuarios (Registrar usuario)
router.post('/', usuarioController.registrarUsuario); 
// POST /api/usuarios/login (Iniciar sesión)
router.post('/login', usuarioController.login); 


// Rutas Protegidas y de Administración
// GET /api/usuarios (Listar todos los usuarios - REQUIERE ADMIN)
router.get(
    '/', 
    protegerRuta, 
    restringirA('administrador'), 
    usuarioController.listarUsuarios
);

// GET /api/usuarios -> Listar todos los usuarios (REQUIERE ADMIN)
router.get(
    '/', 
    protegerRuta, // 👈 1. Requiere un token válido
    restringirA('administrador'), // 👈 2. Requiere el rol 'administrador'
    usuarioController.listarUsuarios
);

// GET /api/usuarios/:id (Detalle de un usuario - Solo Dueño o Admin)
// ... se implementaría aquí con lógica de protección similar a Pedidos ...

module.exports = router;