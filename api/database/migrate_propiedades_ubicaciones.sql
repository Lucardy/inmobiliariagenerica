-- Migración para integrar ubicaciones con propiedades
-- Este script modifica la tabla propiedades para usar la nueva estructura de ubicaciones

USE inmobiliariagenerica;

-- 1. Agregar columnas de ubicación a la tabla propiedades
ALTER TABLE propiedades 
ADD COLUMN ubicacion_id INT NULL AFTER codigo_postal,
ADD COLUMN ubicacion_barrio_id INT NULL AFTER ubicacion_id;

-- 2. Agregar las foreign keys
ALTER TABLE propiedades 
ADD CONSTRAINT fk_propiedades_ubicacion 
FOREIGN KEY (ubicacion_id) REFERENCES ubicaciones(id) ON DELETE SET NULL,
ADD CONSTRAINT fk_propiedades_ubicacion_barrio 
FOREIGN KEY (ubicacion_barrio_id) REFERENCES ubicaciones(id) ON DELETE SET NULL;

-- 3. Crear índices para mejorar rendimiento
CREATE INDEX idx_propiedades_ubicacion ON propiedades(ubicacion_id);
CREATE INDEX idx_propiedades_ubicacion_barrio ON propiedades(ubicacion_barrio_id);

-- 4. Migrar datos existentes (ejemplo)
-- Esto asume que ya tienes datos en las columnas barrio, ciudad, provincia
-- y los mapea a las nuevas ubicaciones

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

-- 5. Comentarios sobre las columnas (opcional, para documentación)
-- Las columnas barrio, ciudad, provincia, codigo_postal se mantienen por compatibilidad
-- pero se recomienda usar ubicacion_id y ubicacion_barrio_id para nuevas propiedades
