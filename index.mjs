
import express from 'express';
import * as controlador from './modelos/componentes/controladores.mjs';
import { middAuditoria } from './midd/middlewares.mjs';

const PUERTO = 3000;
const app = express();


app.use(middAuditoria);
app.use(express.json());


app.get('/api/v1/componentes', controlador.obtenerTodos);
app.get('/api/v1/componentes/:id', controlador.obtenerUno);


app.get('/api/v1/calcular-inventario', controlador.calcularValorInventario);


app.listen(PUERTO, () => {
    console.log(`Servidor iniciado exitosamente en http://localhost:${PUERTO}`);
});