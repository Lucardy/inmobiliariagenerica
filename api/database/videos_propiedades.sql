-- =====================================================
-- TABLA: videos_propiedades
-- Descripción: Almacena los videos asociados a cada propiedad
-- =====================================================

CREATE TABLE IF NOT EXISTS `videos_propiedades` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `propiedad_id` int(11) DEFAULT NULL,
  `ruta` varchar(500) NOT NULL COMMENT 'Ruta del archivo de video o URL si es externo',
  `tipo` varchar(100) NOT NULL DEFAULT 'video/mp4' COMMENT 'Tipo MIME del video (video/mp4, video/webm, etc.)',
  `tamanio` bigint(20) NOT NULL DEFAULT 0 COMMENT 'Tamaño del archivo en bytes',
  `nombre_archivo` varchar(255) NOT NULL COMMENT 'Nombre original del archivo',
  `titulo` varchar(255) DEFAULT NULL COMMENT 'Título opcional del video',
  `descripcion` text DEFAULT NULL COMMENT 'Descripción opcional del video',
  `duracion` int(11) DEFAULT NULL COMMENT 'Duración del video en segundos',
  `es_url_externa` tinyint(1) DEFAULT 0 COMMENT 'Indica si es una URL externa (YouTube, Vimeo, etc.)',
  `url_externa` varchar(500) DEFAULT NULL COMMENT 'URL externa del video (YouTube, Vimeo, etc.)',
  `thumbnail` varchar(500) DEFAULT NULL COMMENT 'URL de la miniatura del video',
  `orden` int(11) DEFAULT 0 COMMENT 'Orden de visualización',
  `activo` tinyint(1) DEFAULT 1 COMMENT 'Si el video está activo',
  `created_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_propiedad_id` (`propiedad_id`),
  KEY `idx_activo` (`activo`),
  KEY `idx_orden` (`orden`),
  KEY `idx_es_url_externa` (`es_url_externa`),
  CONSTRAINT `fk_videos_propiedades_propiedad` FOREIGN KEY (`propiedad_id`) REFERENCES `propiedades` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Videos asociados a propiedades';

-- =====================================================
-- ÍNDICES ADICIONALES PARA OPTIMIZACIÓN
-- =====================================================

-- Índice compuesto para consultas frecuentes
CREATE INDEX `idx_propiedad_activo_orden` ON `videos_propiedades` (`propiedad_id`, `activo`, `orden`);

-- =====================================================
-- COMENTARIOS SOBRE LA ESTRUCTURA
-- =====================================================
-- 
-- Esta tabla permite almacenar:
-- 1. Videos subidos directamente (archivos MP4, WebM, etc.)
-- 2. Videos externos (URLs de YouTube, Vimeo, etc.)
-- 
-- Campos importantes:
-- - ruta: Para videos subidos, contiene la ruta del archivo
-- - url_externa: Para videos externos, contiene la URL completa
-- - es_url_externa: Flag para distinguir entre videos locales y externos
-- - thumbnail: URL de la miniatura (útil para videos externos)
-- - duracion: Duración en segundos (opcional, puede calcularse)
-- - orden: Permite ordenar los videos en la galería
-- 
-- Ejemplo de uso:
-- - Video local: ruta='uploads/propiedades/video123.mp4', es_url_externa=0
-- - Video YouTube: url_externa='https://youtube.com/watch?v=xxx', es_url_externa=1, thumbnail='https://img.youtube.com/vi/xxx/0.jpg'
-- =====================================================

