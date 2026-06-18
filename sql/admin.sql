-- Conectar a la base de datos admin

-- Crear la tabla
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    username VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    session_id VARCHAR(255) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insertar datos
-- Usuario: admin | Contraseña: admin123 (hash generado con bcryptjs, 60 caracteres)
-- NOTA: el hash original provisto por la cátedra tenía solo 51 caracteres y estaba incompleto.
-- Este hash fue regenerado con: bcrypt.hash('admin123', 10)
INSERT INTO usuarios (username, password_hash) VALUES
('admin', '$2b$10$FLRE3tWVdeVQ0AbITfGONOEQhFHE29ojMIruEZEz3Su3YQ/KDZYGm');