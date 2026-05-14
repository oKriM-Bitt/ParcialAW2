

import componentes from './componentes.mjs';

//  Obtener todos los ítems
export function obtenerTodos(req, res) {


    res.json(componentes.datos);
}


export function obtenerUno(req, res) {
  
    const id_buscado = Number(req.params.id); 
    
   
    const filtrados = componentes.datos.filter((productos) => {
        return Number(productos.id) === id_buscado;
    });

    
    if (filtrados.length > 0) {
        res.json(filtrados[0]);

    } else 
    {
        
        res.status(404).json({ mensaje: 'Componente no encontrado en el sistema' });
    }
}



export function calcularValorInventario(req, res) {
    let valorTotal = 0;
    
  
    componentes.datos.forEach(item => {
        valorTotal += item.precio * item.stock;
    });

    
    res.json({ 
        mensaje: "Cálculo de inventario procesado con éxito", 
        total_pesos: valorTotal 
    });
}