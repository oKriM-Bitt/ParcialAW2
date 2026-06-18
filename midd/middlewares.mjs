import jwt from 'jsonwebtoken';

// Consigna 3 - Middleware de auditoría (Parcial 1)
export function middAuditoria(req, res, next) {
    const fecha = new Date().toLocaleString();
    console.log(`[${fecha}] ${req.method} ${req.url}`);
    next();
}

// Consigna 3 - Middleware que verifica el token JWT desde la cookie firmada
export function comprobarToken(req, res, next) {
    const token = req.signedCookies['token'];
    jwt.verify(token, process.env.FIRMA_JWT, (error, payload) => {
        if (error) return res.redirect('/login');
        next();
    });
}
