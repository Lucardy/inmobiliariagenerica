-- Estructura de ubicaciones jerárquicas para el sistema inmobiliario
-- Permite gestionar ubicaciones de forma jerárquica: Provincia -> Ciudad -> Barrio

USE inmobiliariagenerica;

-- Tabla de ubicaciones (estructura jerárquica)
CREATE TABLE IF NOT EXISTS ubicaciones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    tipo ENUM('provincia', 'ciudad', 'barrio', 'zona') NOT NULL,
    parent_id INT NULL,
    codigo_postal VARCHAR(20) NULL,
    latitud DECIMAL(10,8) NULL,
    longitud DECIMAL(11,8) NULL,
    descripcion TEXT NULL,
    activa BOOLEAN DEFAULT TRUE,
    orden INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (parent_id) REFERENCES ubicaciones(id) ON DELETE CASCADE
);

-- Índices para mejorar rendimiento
CREATE INDEX idx_ubicaciones_tipo ON ubicaciones(tipo);
CREATE INDEX idx_ubicaciones_parent ON ubicaciones(parent_id);
CREATE INDEX idx_ubicaciones_activa ON ubicaciones(activa);
CREATE INDEX idx_ubicaciones_orden ON ubicaciones(orden);

-- Datos de ejemplo para San Luis
INSERT INTO ubicaciones (nombre, tipo, parent_id, codigo_postal, descripcion, orden) VALUES
-- Provincia
('San Luis', 'provincia', NULL, NULL, 'Provincia de San Luis, Argentina', 1),

-- Ciudades principales
('San Luis Capital', 'ciudad', 1, '5700', 'Ciudad capital de la provincia', 1),
('Villa Mercedes', 'ciudad', 1, '5730', 'Segunda ciudad más importante de la provincia', 2),
('Merlo', 'ciudad', 1, '5881', 'Ciudad turística en las sierras', 3),
('Carpintería', 'ciudad', 1, '5883', 'Localidad turística en las sierras', 4),
('La Toma', 'ciudad', 1, '5750', 'Ciudad minera', 5),

-- Barrios de San Luis Capital
('Centro', 'barrio', 2, '5700', 'Centro histórico de San Luis', 1),
('Villa Mercedes Norte', 'barrio', 2, '5700', 'Zona norte de la ciudad', 2),
('Villa Mercedes Sur', 'barrio', 2, '5700', 'Zona sur de la ciudad', 3),
('Jardín de San Luis', 'barrio', 2, '5700', 'Barrio residencial', 4),
('La Florida', 'barrio', 2, '5700', 'Barrio residencial', 5),

-- Barrios de Villa Mercedes
('Centro Villa Mercedes', 'barrio', 3, '5730', 'Centro de Villa Mercedes', 1),
('Villa Reynolds', 'barrio', 3, '5730', 'Barrio residencial', 2),
('Villa Salles', 'barrio', 3, '5730', 'Barrio residencial', 3),

-- Barrios de Merlo
('Centro Merlo', 'barrio', 4, '5881', 'Centro de Merlo', 1),
('Rincón del Este', 'barrio', 4, '5881', 'Zona este de Merlo', 2),
('Los Cerrillos', 'barrio', 4, '5881', 'Zona de cerros', 3),
('Paso del Rey', 'barrio', 4, '5881', 'Zona turística', 4),

-- Barrios de Carpintería
('Centro Carpintería', 'barrio', 5, '5883', 'Centro de Carpintería', 1),
('Las Chacras', 'barrio', 5, '5883', 'Zona rural', 2),
('El Trapiche', 'barrio', 5, '5883', 'Zona turística', 3);

-- Datos de ejemplo para otras provincias
INSERT INTO ubicaciones (nombre, tipo, parent_id, codigo_postal, descripcion, orden) VALUES
-- Otras provincias
('Buenos Aires', 'provincia', NULL, NULL, 'Provincia de Buenos Aires, Argentina', 2),
('Córdoba', 'provincia', NULL, NULL, 'Provincia de Córdoba, Argentina', 3),
('Mendoza', 'provincia', NULL, NULL, 'Provincia de Mendoza, Argentina', 4),

-- Ciudades de Buenos Aires
('La Plata', 'ciudad', 19, '1900', 'Capital de la provincia de Buenos Aires', 1),
('Mar del Plata', 'ciudad', 19, '7600', 'Ciudad turística', 2),
('Bahía Blanca', 'ciudad', 19, '8000', 'Ciudad portuaria', 3),

-- Ciudades de Córdoba
('Córdoba Capital', 'ciudad', 20, '5000', 'Capital de la provincia de Córdoba', 1),
('Villa Carlos Paz', 'ciudad', 20, '5152', 'Ciudad turística', 2),
('Alta Gracia', 'ciudad', 20, '5186', 'Ciudad histórica', 3),

-- Ciudades de Mendoza
('Mendoza Capital', 'ciudad', 21, '5500', 'Capital de la provincia de Mendoza', 1),
('San Rafael', 'ciudad', 21, '5600', 'Ciudad turística', 2),
('Malargüe', 'ciudad', 21, '5613', 'Ciudad turística', 3);
