import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cookieParser from 'cookie-parser';
import { middAuditoria, comprobarToken } from './midd/middlewares.mjs';
import * as controlador from './modelos/componentes/controladores.mjs';
import { autenticar } from './modelos/usuarios/usuarios.mjs';

const PUERTO = process.env.PUERTO || 3000;
const app = express();

app.use(middAuditoria);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser(process.env.FIRMA_COOKIE));

// Consigna 1 - Servir CSS públicamente
app.use('/styles', express.static('./Fronts/Css'));

// Consigna 1 - Servir JS protegido (archivos en Fronts/Js/)
app.use('/js', comprobarToken, express.static('./Fronts/Js'));

// Consigna 1 - Página de login (pública)
app.use('/login', express.static('./Fronts/login'));

// Consigna 1 - Páginas protegidas
app.use('/items', comprobarToken, express.static('./Fronts/items'));
app.use('/item', comprobarToken, express.static('./Fronts/item'));
app.use('/procedimiento', comprobarToken, express.static('./Fronts/procedimiento'));

// Consigna 1 - Raíz redirige al login
app.get('/', (req, res) => res.redirect('/login'));

// Consigna 1 - Autenticación: recibe form, valida y setea cookie con token
app.post('/autenticar', autenticar);

// Consigna 1 - Cerrar sesión: elimina la cookie y redirige al login
app.get('/cerrar-sesion', (req, res) => {
    res.clearCookie('token');
    res.redirect('/login');
});

// Consigna 2 - Endpoints de la API protegidos con token
app.get('/api/v1/componentes', comprobarToken, controlador.obtenerTodos);
app.get('/api/v1/componentes/:id', comprobarToken, controlador.obtenerUno);

// Consigna 2 - Endpoint de procedimiento protegido
app.get('/api/v1/calcular-inventario', comprobarToken, controlador.calcularValorInventario);

app.listen(PUERTO, () => {
    console.log(`Servidor iniciado en http://localhost:${PUERTO}`);
});
