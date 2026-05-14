


export function middAuditoria(req, res, next) {
    const fecha = new Date().toLocaleString();
    
  
    console.log(`[${fecha}] Petición recibida: ${req.method} en ${req.url}`);
    
    
    next();
}