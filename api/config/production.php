<?php
/**
 * Configuración específica para producción
 * Este archivo se puede incluir en producción para configuraciones adicionales
 */

// Configuración de headers de seguridad para producción
if (!headers_sent()) {
    // Headers de seguridad
    header('X-Content-Type-Options: nosniff');
    header('X-Frame-Options: DENY');
    header('X-XSS-Protection: 1; mode=block');
    header('Referrer-Policy: strict-origin-when-cross-origin');
    
    // Configuración de PHP para producción
    ini_set('display_errors', 0);
    ini_set('log_errors', 1);
    ini_set('error_log', __DIR__ . '/../../logs/error.log');
    
    // Configuración de uploads
    ini_set('upload_max_filesize', '10M');
    ini_set('post_max_size', '10M');
    ini_set('max_execution_time', 300);
    ini_set('memory_limit', '256M');
}

// Función para verificar si estamos en producción
function isProduction() {
    return getenv('ENVIRONMENT') === 'production' || 
           (isset($_SERVER['HTTP_HOST']) && strpos($_SERVER['HTTP_HOST'], 'inmobiliariacip.com') !== false);
}

// Función para obtener la URL base correcta
function getBaseUrl() {
    if (isProduction()) {
        return 'https://inmobiliariacip.com';
    }
    return 'http://localhost/inmobiliariagenerica';
}

// Función para obtener la URL de la API correcta
function getApiUrl() {
    if (isProduction()) {
        return 'https://inmobiliariacip.com/api';
    }
    return 'http://localhost/inmobiliariagenerica/api';
}
?>
