<?php
/**
 * Script para verificar los límites de configuración de PHP para uploads
 * Útil para diagnosticar problemas con la carga de múltiples imágenes
 */

header('Content-Type: application/json');

$limits = [
    'upload_max_filesize' => ini_get('upload_max_filesize'),
    'post_max_size' => ini_get('post_max_size'),
    'max_file_uploads' => ini_get('max_file_uploads'),
    'max_input_vars' => ini_get('max_input_vars'),
    'max_execution_time' => ini_get('max_execution_time'),
    'memory_limit' => ini_get('memory_limit'),
    'max_input_time' => ini_get('max_input_time'),
];

// Convertir valores a bytes para comparación
function convertToBytes($value) {
    $value = trim($value);
    $last = strtolower($value[strlen($value)-1]);
    $value = (int) $value;
    
    switch($last) {
        case 'g':
            $value *= 1024;
        case 'm':
            $value *= 1024;
        case 'k':
            $value *= 1024;
    }
    
    return $value;
}

$limits_bytes = [];
foreach ($limits as $key => $value) {
    $limits_bytes[$key] = [
        'original' => $value,
        'bytes' => convertToBytes($value),
        'mb' => round(convertToBytes($value) / (1024 * 1024), 2)
    ];
}

// Verificar si hay problemas potenciales
$warnings = [];

if ($limits_bytes['upload_max_filesize']['bytes'] < 1 * 1024 * 1024) {
    $warnings[] = 'upload_max_filesize es menor a 1MB - puede limitar imágenes';
}

if ($limits_bytes['post_max_size']['bytes'] < 10 * 1024 * 1024) {
    $warnings[] = 'post_max_size es menor a 10MB - puede limitar múltiples imágenes';
}

if ($limits_bytes['max_file_uploads']['bytes'] < 4) {
    $warnings[] = 'max_file_uploads es menor a 4 - puede limitar la cantidad de imágenes simultáneas';
}

if ($limits_bytes['max_execution_time']['bytes'] < 30) {
    $warnings[] = 'max_execution_time es menor a 30 segundos - puede causar timeouts en uploads grandes';
}

echo json_encode([
    'success' => true,
    'limits' => $limits_bytes,
    'warnings' => $warnings,
    'recommendations' => [
        'Para subir 4 imágenes de 1MB cada una, se recomienda:',
        '- upload_max_filesize: 1M o más',
        '- post_max_size: 10M o más (para 4 imágenes + datos del formulario)',
        '- max_file_uploads: 4 o más',
        '- max_execution_time: 60 o más',
        '- memory_limit: 128M o más'
    ]
], JSON_PRETTY_PRINT);
?>
