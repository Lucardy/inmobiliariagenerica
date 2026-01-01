-- Script completo para implementar el sistema de ubicaciones jerárquicas
-- Este script debe ejecutarse en la base de datos inmobiliariagenerica

USE inmobiliariagenerica;

-- =====================================================
-- PASO 1: Crear la tabla de ubicaciones
-- =====================================================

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

-- =====================================================
-- PASO 2: Insertar datos de ejemplo
-- =====================================================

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

-- =====================================================
-- PASO 3: Agregar columnas de ubicación a la tabla propiedades
-- =====================================================

-- Agregar columnas de ubicación a la tabla propiedades
ALTER TABLE propiedades 
ADD COLUMN ubicacion_id INT NULL AFTER codigo_postal,
ADD COLUMN ubicacion_barrio_id INT NULL AFTER ubicacion_id;

-- Agregar las foreign keys
ALTER TABLE propiedades 
ADD CONSTRAINT fk_propiedades_ubicacion 
FOREIGN KEY (ubicacion_id) REFERENCES ubicaciones(id) ON DELETE SET NULL,
ADD CONSTRAINT fk_propiedades_ubicacion_barrio 
FOREIGN KEY (ubicacion_barrio_id) REFERENCES ubicaciones(id) ON DELETE SET NULL;

-- Crear índices para mejorar rendimiento
CREATE INDEX idx_propiedades_ubicacion ON propiedades(ubicacion_id);
CREATE INDEX idx_propiedades_ubicacion_barrio ON propiedades(ubicacion_barrio_id);

-- =====================================================
-- PASO 4: Migrar datos existentes de propiedades
-- =====================================================

-- Actualizar propiedades existentes con ubicaciones de San Luis
UPDATE propiedades 
SET ubicacion_id = (
    SELECT id FROM ubicaciones 
    WHERE nombre = propiedades.ciudad 
    AND tipo = 'ciudad' 
    AND parent_id = (
        SELECT id FROM ubicaciones 
        WHERE nombre = propiedades.provincia 
        AND tipo = 'provincia'
    )
    LIMIT 1
)
WHERE ciudad IS NOT NULL AND provincia IS NOT NULL;

-- Actualizar propiedades con barrios específicos
UPDATE propiedades 
SET ubicacion_barrio_id = (
    SELECT id FROM ubicaciones 
    WHERE nombre = propiedades.barrio 
    AND tipo = 'barrio' 
    AND parent_id = ubicacion_id
    LIMIT 1
)
WHERE barrio IS NOT NULL AND ubicacion_id IS NOT NULL;

-- =====================================================
-- PASO 5: Crear tabla de respaldo (opcional)
-- =====================================================

-- Crear tabla de respaldo de las columnas originales
CREATE TABLE propiedades_backup_ubicaciones AS
SELECT 
    id,
    barrio,
    ciudad,
    provincia,
    codigo_postal,
    ubicacion_id,
    ubicacion_barrio_id,
    created_at
FROM propiedades;

-- =====================================================
-- PASO 6: Verificar la migración
-- =====================================================

-- Mostrar estadísticas de la migración
SELECT 
    'Total propiedades' as descripcion,
    COUNT(*) as cantidad
FROM propiedades
UNION ALL
SELECT 
    'Propiedades con ubicacion_id',
    COUNT(*)
FROM propiedades
WHERE ubicacion_id IS NOT NULL
UNION ALL
SELECT 
    'Propiedades con ubicacion_barrio_id',
    COUNT(*)
FROM propiedades
WHERE ubicacion_barrio_id IS NOT NULL;

-- Mostrar algunas propiedades migradas como ejemplo
SELECT 
    p.id,
    p.titulo,
    p.ciudad,
    p.provincia,
    p.ubicacion_id,
    u.nombre as ubicacion_nombre,
    u.tipo as ubicacion_tipo
FROM propiedades p
LEFT JOIN ubicaciones u ON p.ubicacion_id = u.id
WHERE p.ubicacion_id IS NOT NULL
LIMIT 10;

-- =====================================================
-- MENSAJE DE ÉXITO
-- =====================================================

SELECT 'Sistema de ubicaciones implementado exitosamente!' as mensaje;
SELECT 'Puedes mantener las columnas barrio, ciudad, provincia por compatibilidad' as nota;
SELECT 'o eliminarlas más adelante si ya no las necesitas' as recomendacion;
