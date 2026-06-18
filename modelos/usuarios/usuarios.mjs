import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '../../conexion.bd.mjs';

// Consigna 3 - Autenticación: consulta BD, verifica hash, firma JWT y setea cookie
export async function autenticar(req, res) {
    const { usuario, pass } = req.body;

    if (!usuario || !pass) return res.redirect('/login');

    try {
        const resultado = await pool.query(
            'SELECT * FROM usuarios WHERE username = $1',
            [usuario]
        );

        if (resultado.rowCount === 0) return res.redirect('/login');

        const user = resultado.rows[0];
        const passValida = await bcrypt.compare(pass, user.password_hash);

        if (!passValida) return res.redirect('/login');

        const payload = { usuario: user.username };

        jwt.sign(payload, process.env.FIRMA_JWT, { expiresIn: '1h' }, (error, token) => {
            if (error) return res.redirect('/login');

            res.cookie('token', token, {
                httpOnly: true,
                signed: true,
                sameSite: 'lax',
                secure: false,
            });

            res.redirect('/items');
        });

    } catch (error) {
        console.error(error);
        res.redirect('/login');
    }
}
