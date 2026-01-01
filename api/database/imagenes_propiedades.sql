-- Tabla para almacenar imágenes de propiedades
CREATE TABLE IF NOT EXISTS `imagenes_propiedades` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombre_archivo` varchar(255) NOT NULL,
  `ruta` varchar(500) NOT NULL,
  `tipo` varchar(100) NOT NULL,
  `tamanio` int(11) NOT NULL,
  `propiedad_id` int(11) DEFAULT NULL,
  `orden` int(11) DEFAULT 0,
  `activo` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_propiedad_id` (`propiedad_id`),
  KEY `idx_activo` (`activo`),
  KEY `idx_orden` (`orden`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla de relación entre propiedades e imágenes
CREATE TABLE IF NOT EXISTS `propiedad_imagenes` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `propiedad_id` int(11) NOT NULL,
  `imagen_id` int(11) NOT NULL,
  `orden` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_propiedad_imagen` (`propiedad_id`, `imagen_id`),
  KEY `idx_propiedad_id` (`propiedad_id`),
  KEY `idx_imagen_id` (`imagen_id`),
  KEY `idx_orden` (`orden`),
  CONSTRAINT `fk_propiedad_imagenes_propiedad` FOREIGN KEY (`propiedad_id`) REFERENCES `propiedades` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_propiedad_imagenes_imagen` FOREIGN KEY (`imagen_id`) REFERENCES `imagenes_propiedades` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
