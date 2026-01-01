<?php
// Inicialización para hosting
require_once __DIR__ . '/../../init_hosting.php';
require_once __DIR__ . '/../../utils/ImageHandler.php';
require_once __DIR__ . '/../../utils/ImageProcessor.php';

try {
    // Verificar que sea una petición POST
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        handleError('Método no permitido', 405);
    }

    $conn = testDatabaseConnection();

    // Verificar que se haya enviado un archivo
    if (!isset($_FILES['imagenes'])) {
        throw new Exception('No se han enviado imágenes');
    }

    // Obtener propiedad_id si se proporciona (opcional)
    $propiedad_id = isset($_POST['propiedad_id']) ? (int)$_POST['propiedad_id'] : null;

    // Verificar que no haya errores en la subida
    if ($_FILES['imagenes']['error'] !== UPLOAD_ERR_OK) {
        $error = match($_FILES['imagenes']['error']) {
            UPLOAD_ERR_INI_SIZE => 'El archivo excede el tamaño máximo permitido por PHP (máximo 5MB)',
            UPLOAD_ERR_FORM_SIZE => 'El archivo excede el tamaño máximo permitido por el formulario (máximo 5MB)',
            UPLOAD_ERR_PARTIAL => 'El archivo solo se subió parcialmente',
            UPLOAD_ERR_NO_FILE => 'No se subió ningún archivo',
            UPLOAD_ERR_NO_TMP_DIR => 'Falta la carpeta temporal',
            UPLOAD_ERR_CANT_WRITE => 'No se pudo escribir el archivo en el disco',
            UPLOAD_ERR_EXTENSION => 'Una extensión de PHP detuvo la subida del archivo',
            default => 'Error desconocido al subir el archivo'
        };
        throw new Exception($error);
    }

    // Usar ruta relativa que funciona tanto en local como en hosting
    $uploadDir = __DIR__ . '/../../uploads/propiedades';
    
    // Crear el directorio si no existe
    if (!file_exists($uploadDir)) {
        if (!mkdir($uploadDir, 0755, true)) {
            throw new Exception('No se pudo crear el directorio de uploads: ' . $uploadDir);
        }
    }
    
    // Verificar permisos de escritura
    if (!is_writable($uploadDir)) {
        // Intentar cambiar permisos
        chmod($uploadDir, 0755);
        if (!is_writable($uploadDir)) {
            throw new Exception('El directorio de uploads no tiene permisos de escritura. Ruta: ' . $uploadDir . ' Permisos actuales: ' . substr(sprintf('%o', fileperms($uploadDir)), -4));
        }
    }

    $uploaded_images = [];
    $files = [];
    $errors = [];
    $skipped_files = [];
    
    // LÓGICA SIMPLIFICADA: Solo manejar la estructura estándar de PHP
    if (isset($_FILES['imagenes'])) {
        if (is_array($_FILES['imagenes']['name'])) {
            // Múltiples archivos
            $file_count = count($_FILES['imagenes']['name']);
            for ($i = 0; $i < $file_count; $i++) {
                $files[] = [
                    'name' => $_FILES['imagenes']['name'][$i],
                    'type' => $_FILES['imagenes']['type'][$i],
                    'tmp_name' => $_FILES['imagenes']['tmp_name'][$i],
                    'error' => $_FILES['imagenes']['error'][$i],
                    'size' => $_FILES['imagenes']['size'][$i]
                ];
            }
        } else {
            // Un solo archivo
            $files[] = [
                'name' => $_FILES['imagenes']['name'],
                'type' => $_FILES['imagenes']['type'],
                'tmp_name' => $_FILES['imagenes']['tmp_name'],
                'error' => $_FILES['imagenes']['error'],
                'size' => $_FILES['imagenes']['size']
            ];
        }
    }


    // Procesar cada imagen
    foreach ($files as $file) {
        $fileName = $file['name'];
        
        // Verificar que no haya errores en la subida
        if ($file['error'] !== UPLOAD_ERR_OK) {
            $errorMsg = match($file['error']) {
                UPLOAD_ERR_INI_SIZE => 'El archivo excede el tamaño máximo permitido por PHP',
                UPLOAD_ERR_FORM_SIZE => 'El archivo excede el tamaño máximo permitido por el formulario',
                UPLOAD_ERR_PARTIAL => 'El archivo solo se subió parcialmente',
                UPLOAD_ERR_NO_FILE => 'No se subió ningún archivo',
                UPLOAD_ERR_NO_TMP_DIR => 'Falta la carpeta temporal',
                UPLOAD_ERR_CANT_WRITE => 'No se pudo escribir el archivo en el disco',
                UPLOAD_ERR_EXTENSION => 'Una extensión de PHP detuvo la subida del archivo',
                default => 'Error desconocido al subir el archivo'
            };
            $skipped_files[] = ['archivo' => $fileName, 'error' => $errorMsg];
            continue;
        }

        // Verificar tamaño (máximo 5MB)
        if ($file['size'] > 5 * 1024 * 1024) {
            $skipped_files[] = ['archivo' => $fileName, 'error' => 'El archivo es demasiado grande (máximo 5MB)'];
            continue;
        }

        // Verificar tipo de archivo
        $allowed_types = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/avif'];
        if (!in_array($file['type'], $allowed_types)) {
            $skipped_files[] = ['archivo' => $fileName, 'error' => 'Tipo de archivo no permitido. Solo se permiten JPG, PNG, WEBP y AVIF'];
            continue;
        }

        try {
            // Procesar la imagen con ImageProcessor (genera múltiples tamaños)
            $imageProcessor = new ImageProcessor($uploadDir, 'propiedades');
            $imageVersions = $imageProcessor->processImage($file, true); // true = generar WebP
            
            // Usar la ruta large como principal (o medium si no hay large)
            $imagePath = $imageVersions['large'] ?? $imageVersions['medium'] ?? $imageVersions['original'];
            
            // Guardar la imagen en la base de datos
            $sql = "INSERT INTO imagenes_propiedades (
                nombre_archivo, ruta, tipo, tamanio, propiedad_id, orden, activa, created_at
            ) VALUES (
                :nombre_archivo, :ruta, :tipo, :tamanio, :propiedad_id, 0, 1, NOW()
            )";

            $stmt = $conn->prepare($sql);
            $stmt->bindParam(':nombre_archivo', $file['name']);
            $stmt->bindParam(':ruta', $imagePath);
            $stmt->bindParam(':tipo', $file['type']);
            $stmt->bindParam(':tamanio', $file['size']);
            $stmt->bindParam(':propiedad_id', $propiedad_id);

            if ($stmt->execute()) {
                $imagen_id = $conn->lastInsertId();
                $uploaded_images[] = [
                    'id' => $imagen_id,
                    'ruta' => $imagePath,
                    'nombre_archivo' => $file['name'],
                    'tipo' => $file['type'],
                    'tamanio' => $file['size'],
                    'versions' => $imageVersions // Incluir todas las versiones generadas
                ];
            } else {
                // Si falla la inserción en la BD, eliminar todas las versiones
                $baseName = pathinfo($imagePath, PATHINFO_FILENAME);
                $imageProcessor->deleteImageVersions($baseName);
                $skipped_files[] = ['archivo' => $fileName, 'error' => 'Error al guardar en la base de datos'];
            }
        } catch (Exception $e) {
            $skipped_files[] = ['archivo' => $fileName, 'error' => $e->getMessage()];
        }
    }

    // Preparar mensaje de respuesta
    $totalFiles = count($files);
    $uploadedCount = count($uploaded_images);
    $skippedCount = count($skipped_files);
    
    $message = "Se procesaron {$totalFiles} archivo(s). ";
    $message .= "Subidos exitosamente: {$uploadedCount}. ";
    
    if ($skippedCount > 0) {
        $message .= "Archivos omitidos: {$skippedCount}.";
    }
    
    // Devolver las rutas de las imágenes con información adicional
    $response = [
        'uploaded_images' => $uploaded_images,
        'skipped_files' => $skipped_files,
        'summary' => [
            'total_files' => $totalFiles,
            'uploaded_count' => $uploadedCount,
            'skipped_count' => $skippedCount
        ]
    ];
    
    handleSuccess($response, $message);

} catch (Exception $e) {
    error_log("Error en upload_image.php: " . $e->getMessage());
    handleError('Error al subir imágenes: ' . $e->getMessage(), 500, [
        'error' => $e->getMessage(),
        'file' => $e->getFile(),
        'line' => $e->getLine(),
        'upload_dir' => $uploadDir ?? 'No definido',
        'server_info' => [
            'php_version' => PHP_VERSION,
            'upload_max_filesize' => ini_get('upload_max_filesize'),
            'post_max_size' => ini_get('post_max_size'),
            'memory_limit' => ini_get('memory_limit')
        ]
    ]);
}
?>
