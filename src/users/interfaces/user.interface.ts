/*
CREATE TABLE usuario (
    id SERIAL PRIMARY KEY,
    rol_id INTEGER NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    correo VARCHAR(150) UNIQUE NOT NULL,
    telefono VARCHAR(20),
    provincia VARCHAR(100),
    ciudad VARCHAR(100),
    fecha_nacimiento DATE,
    genero VARCHAR(50),
    -- Relación con la tabla Roles
    CONSTRAINT fk_rol FOREIGN KEY (rol_id) REFERENCES roles(id) ON DELETE RESTRICT
);



*/

export interface IUser {
    
}
