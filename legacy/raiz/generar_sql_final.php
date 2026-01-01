<?php
/**
 * Script para generar el SQL final sin tablas no utilizadas
 */

$inputFile = 'inmobiliariagenerica_limpio.sql';
$outputFile = 'inmobiliariagenerica_final.sql';

// Leer el archivo original
$content = file_get_contents($inputFile);

// Tablas que NO se usan (eliminar completamente)
$tablasNoUsadas = [
    'productos',
    'categorias', 
    'stock',
    'talles',
    'tipos_talle',
    'producto_talle',
    'movimientos_stock',
    'historial_precios',
    'visitas_propiedades',
    'propiedades_completas'
];

echo "🔍 Generando SQL final sin tablas no utilizadas...\n";

// Eliminar completamente las tablas no utilizadas
foreach ($tablasNoUsadas as $tabla) {
    echo "❌ Eliminando tabla: $tabla\n";
    
    // Eliminar CREATE TABLE completo
    $pattern = "/-- Estructura de tabla para la tabla `$tabla`.*?CREATE TABLE `$tabla`.*?ENGINE=InnoDB.*?;/s";
    $content = preg_replace($pattern, '', $content);
    
    // Eliminar INSERT INTO completo
    $pattern = "/-- Volcado de datos para la tabla `$tabla`.*?INSERT INTO `$tabla`.*?;/s";
    $content = preg_replace($pattern, '', $content);
    
    // Eliminar AUTO_INCREMENT
    $pattern = "/-- AUTO_INCREMENT de la tabla `$tabla`.*?ALTER TABLE `$tabla`.*?AUTO_INCREMENT.*?;/s";
    $content = preg_replace($pattern, '', $content);
    
    // Eliminar restricciones y foreign keys
    $pattern = "/-- Filtros para la tabla `$tabla`.*?ALTER TABLE `$tabla`.*?;/s";
    $content = preg_replace($pattern, '', $content);
    
    // Eliminar cualquier referencia restante
    $pattern = "/ALTER TABLE `$tabla`.*?;/s";
    $content = preg_replace($pattern, '', $content);
}

// Limpiar líneas vacías múltiples
$content = preg_replace('/\n\s*\n\s*\n/', "\n\n", $content);

// Limpiar comentarios vacíos
$content = preg_replace('/--\s*\n/', '', $content);

// Agregar header optimizado
$header = "-- =====================================================\n";
$header .= "-- BASE DE DATOS OPTIMIZADA - INMOBILIARIA CIP\n";
$header .= "-- =====================================================\n";
$header .= "-- Generado: " . date('Y-m-d H:i:s') . "\n";
$header .= "-- Versión: Optimizada para producción\n";
$header .= "-- \n";
$header .= "-- TABLAS INCLUIDAS (12 tablas):\n";
$header .= "-- ✅ propiedades - Propiedades inmobiliarias\n";
$header .= "-- ✅ caracteristicas - Características de propiedades\n";
$header .= "-- ✅ propiedad_caracteristicas - Relación propiedades-características\n";
$header .= "-- ✅ imagenes_propiedades - Imágenes de propiedades\n";
$header .= "-- ✅ tipos_propiedad - Tipos de propiedad (casa, depto, etc.)\n";
$header .= "-- ✅ ubicaciones - Ubicaciones geográficas\n";
$header .= "-- ✅ banners - Banners del sitio web\n";
$header .= "-- ✅ usuarios - Usuarios del sistema\n";
$header .= "-- ✅ roles - Roles de usuarios\n";
$header .= "-- ✅ contactos - Contactos de propiedades\n";
$header .= "-- ✅ favoritos - Propiedades favoritas\n";
$header .= "-- ✅ configuracion_sistema - Configuración del sistema\n";
$header .= "-- \n";
$header .= "-- TABLAS ELIMINADAS (10 tablas no utilizadas):\n";
$header .= "-- ❌ productos, categorias, stock, talles, tipos_talle\n";
$header .= "-- ❌ producto_talle, movimientos_stock, historial_precios\n";
$header .= "-- ❌ visitas_propiedades, propiedades_completas\n";
$header .= "-- =====================================================\n\n";

$content = $header . $content;

// Escribir archivo final
file_put_contents($outputFile, $content);

echo "✅ SQL final generado: $outputFile\n";
echo "📊 Estadísticas:\n";
echo "- Tamaño original: " . number_format(strlen(file_get_contents($inputFile))) . " bytes\n";
echo "- Tamaño final: " . number_format(strlen($content)) . " bytes\n";
echo "- Reducción: " . number_format((1 - strlen($content) / strlen(file_get_contents($inputFile))) * 100, 1) . "%\n";

echo "\n🎯 Archivo listo para importar en producción!\n";
?>
