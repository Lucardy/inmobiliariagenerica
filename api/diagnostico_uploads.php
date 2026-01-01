<?php
// Archivo de diagnóstico para uploads
require_once __DIR__ . '/init_hosting.php';

$diagnostico = [
    'timestamp' => date('Y-m-d H:i:s'),
    'directorios' => [],
    'permisos' => [],
    'configuracion_php' => [],
    'pruebas' => []
];

try {
    // Verificar directorios de uploads
    $directorios = [
        'uploads' => __DIR__ . '/uploads',
        'uploads_propiedades' => __DIR__ . '/uploads/propiedades',
        'uploads_productos' => __DIR__ . '/uploads/productos',
        'uploads_banners' => __DIR__ . '/uploads/banners',
        'uploads_temp' => __DIR__ . '/uploads/temp'
    ];

    foreach ($directorios as $nombre => $ruta) {
        $diagnostico['directorios'][$nombre] = [
            'ruta' => $ruta,
            'existe' => file_exists($ruta),
            'es_directorio' => is_dir($ruta),
            'escribible' => is_writable($ruta),
            'permisos' => file_exists($ruta) ? substr(sprintf('%o', fileperms($ruta)), -4) : 'N/A'
        ];

        // Intentar crear directorio si no existe
        if (!file_exists($ruta)) {
            if (mkdir($ruta, 0755, true)) {
                $diagnostico['directorios'][$nombre]['creado'] = true;
                $diagnostico['directorios'][$nombre]['existe'] = true;
                $diagnostico['directorios'][$nombre]['es_directorio'] = true;
            } else {
                $diagnostico['directorios'][$nombre]['error_creacion'] = 'No se pudo crear el directorio';
            }
        }
    }

    // Verificar configuración de PHP
    $diagnostico['configuracion_php'] = [
        'upload_max_filesize' => ini_get('upload_max_filesize'),
        'post_max_size' => ini_get('post_max_size'),
        'max_execution_time' => ini_get('max_execution_time'),
        'memory_limit' => ini_get('memory_limit'),
        'file_uploads' => ini_get('file_uploads') ? 'Habilitado' : 'Deshabilitado',
        'upload_tmp_dir' => ini_get('upload_tmp_dir') ?: 'Por defecto del sistema',
        'max_file_uploads' => ini_get('max_file_uploads')
    ];

    // Verificar extensiones necesarias
    $diagnostico['extensiones'] = [
        'gd' => extension_loaded('gd'),
        'fileinfo' => extension_loaded('fileinfo'),
        'exif' => extension_loaded('exif')
    ];

    // Probar escritura en directorio de propiedades
    $testDir = __DIR__ . '/uploads/propiedades';
    if (is_writable($testDir)) {
        $testFile = $testDir . '/test_' . time() . '.txt';
        if (file_put_contents($testFile, 'test') !== false) {
            $diagnostico['pruebas']['escritura_archivo'] = 'Exitosa';
            unlink($testFile); // Limpiar archivo de prueba
        } else {
            $diagnostico['pruebas']['escritura_archivo'] = 'Falló';
        }
    } else {
        $diagnostico['pruebas']['escritura_archivo'] = 'Directorio no escribible';
    }

    // Verificar variables de entorno
    $diagnostico['variables_entorno'] = [
        'DOCUMENT_ROOT' => $_SERVER['DOCUMENT_ROOT'] ?? 'No definido',
        'SCRIPT_FILENAME' => $_SERVER['SCRIPT_FILENAME'] ?? 'No definido',
        'HTTP_HOST' => $_SERVER['HTTP_HOST'] ?? 'No definido'
    ];

    // Verificar espacio en disco
    $diagnostico['espacio_disco'] = [
        'directorio_actual' => [
            'libre' => disk_free_space(__DIR__),
            'total' => disk_total_space(__DIR__),
            'usado' => disk_total_space(__DIR__) - disk_free_space(__DIR__)
        ]
    ];

    $diagnostico['success'] = true;

} catch (Exception $e) {
    $diagnostico['success'] = false;
    $diagnostico['error'] = $e->getMessage();
}

echo json_encode($diagnostico, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);

?>
