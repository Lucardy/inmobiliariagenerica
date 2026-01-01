-- Script para agregar características faltantes SIN DUPLICADOS
-- Usa INSERT IGNORE para evitar errores si ya existen

USE inmobiliariagenerica;

-- Características de Superficie y Construcción
INSERT IGNORE INTO caracteristicas (nombre, tipo, unidad, descripcion, orden) VALUES
('Sup cubierta', 'numero', 'm²', 'Superficie cubierta de la propiedad', 16),
('Sup semicubierta', 'numero', 'm²', 'Superficie semicubierta de la propiedad', 17),
('Sup Terreno', 'numero', 'm²', 'Superficie total del terreno', 18);

-- Características de Ambientes
INSERT IGNORE INTO caracteristicas (nombre, tipo, unidad, descripcion, orden) VALUES
('Cocina', 'booleano', '', 'Posee cocina', 19),
('Comedor', 'booleano', '', 'Posee comedor', 20);

-- Características de Estacionamiento
INSERT IGNORE INTO caracteristicas (nombre, tipo, unidad, descripcion, orden) VALUES
('Cochera', 'booleano', '', 'Posee cochera o garage', 21);

-- Características de Construcción
INSERT IGNORE INTO caracteristicas (nombre, tipo, unidad, descripcion, orden) VALUES
('Plantas', 'numero', '', 'Cantidad de plantas o pisos', 22);

-- Características de Exteriores
INSERT IGNORE INTO caracteristicas (nombre, tipo, unidad, descripcion, orden) VALUES
('Terraza', 'booleano', '', 'Posee terraza', 23),
('Parrilla', 'booleano', '', 'Posee parrilla', 24);

-- Características de Vista
INSERT IGNORE INTO caracteristicas (nombre, tipo, unidad, descripcion, orden) VALUES
('Vista a la sierra', 'booleano', '', 'Posee vista a la sierra', 25),
('Vista al valle', 'booleano', '', 'Posee vista al valle', 26);

-- Características de Servicios Básicos
INSERT IGNORE INTO caracteristicas (nombre, tipo, unidad, descripcion, orden) VALUES
('Agua corriente', 'booleano', '', 'Posee agua corriente', 27),
('Electricidad', 'booleano', '', 'Posee electricidad', 28),
('Luz eléctrica', 'booleano', '', 'Posee luz eléctrica', 29),
('Alumbrado publico', 'booleano', '', 'Posee alumbrado público', 30),
('Gas Natural', 'booleano', '', 'Posee gas natural', 31),
('Gas envasado', 'booleano', '', 'Posee gas envasado', 32);

-- Características de Seguridad
INSERT IGNORE INTO caracteristicas (nombre, tipo, unidad, descripcion, orden) VALUES
('Seguridad', 'booleano', '', 'Posee seguridad', 33);

-- Características de Gastos
INSERT IGNORE INTO caracteristicas (nombre, tipo, unidad, descripcion, orden) VALUES
('Expensas', 'numero', 'USD', 'Monto de expensas', 34);

-- Características de Terreno
INSERT IGNORE INTO caracteristicas (nombre, tipo, unidad, descripcion, orden) VALUES
('Frente', 'numero', 'm', 'Frente del terreno', 35),
('Fondo', 'numero', 'm', 'Fondo del terreno', 36),
('Arboleda autóctona', 'booleano', '', 'Posee arboleda autóctona', 37),
('Desmalezado', 'booleano', '', 'Terreno desmalezado', 38),
('Alambrado', 'booleano', '', 'Terreno alambrado', 39);

-- Mostrar resultado final
SELECT 'RESULTADO FINAL:' as mensaje;
SELECT 
    'Total de características después de la inserción:' as descripcion,
    COUNT(*) as total
FROM caracteristicas;

SELECT 'Nuevas características agregadas:' as mensaje;
SELECT nombre, tipo, unidad, orden 
FROM caracteristicas 
WHERE orden >= 16 
ORDER BY orden;

SELECT 'Estadísticas por tipo:' as mensaje;
SELECT tipo, COUNT(*) as cantidad 
FROM caracteristicas 
GROUP BY tipo 
ORDER BY tipo;
