# Holaa profe, Nota — Setup del proyecto

## Pasos para levantar la aplicación

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar variables de entorno
Crear un archivo `.env` en la raíz del proyecto con el siguiente contenido (ajustar usuario/contraseña según la instalación local de PostgreSQL):

```
PUERTO=3000
BD_HOST=localhost
BD_PORT=5432
BD_NAME=admin
BD_USER=postgres
BD_PASS=tu_contraseña
FIRMA_COOKIE=clave_secreta_cookie
JWT_SECRET=clave_secreta_jwt
```

### 3. Crear la base de datos en PostgreSQL
```sql
CREATE DATABASE admin;
```

Luego conectarse a la base `admin` y ejecutar el script `sql/admin.sql`.

### 4. Ejecutar el script SQL
```bash
psql -U postgres -d admin -f sql/admin.sql
```

Credenciales de acceso: **usuario:** `admin` | **contraseña:** `admin123`

### 5. Iniciar el servidor
```bash
node index.mjs
```

Acceder a `http://localhost:3000`

---

## Aclaración sobre el hash de la contraseña

El hash incluido en el `INSERT` del script SQL provisto por la cátedra tenía **51 caracteres en lugar de los 60 que requiere bcrypt**, lo que causaba que `bcrypt.compare()` fallara siempre (login inválido para cualquier contraseña).

Por este motivo el hash fue **regenerado con `bcryptjs`** y reemplazado en `sql/admin.sql`. El hash correcto corresponde a la contraseña `admin123`.


El hash impreso puede reemplazarse en el `INSERT` del SQL o actualizarse en la BD con:
```sql
UPDATE usuarios SET password_hash = 'NUEVO_HASH' WHERE username = 'admin';
```



Yo directamente cree la base de datos admin en postgree y le tire esto 
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    username VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    session_id VARCHAR(255) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO usuarios (username, password_hash) VALUES
('admin', '$2a$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36rQoeG6Lruj3mCq9q');
----------

Luego la cambie por esta porqe no me tomaba el hash 
UPDATE usuarios SET password_hash = '$2b$10$zdfIffXpQPgg21gRt.KDlOBxZgYrzxV4ERE3boOwqW9dNDvsLp/46' WHERE username = 'admin';