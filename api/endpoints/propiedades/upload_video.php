<?php
// Inicialización para hosting
require_once __DIR__ . '/../../init_hosting.php';

try {
    // Verificar que sea una petición POST
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        handleError('Método no permitido', 405);
    }

    $conn = testDatabaseConnection();

    // Obtener propiedad_id si se proporciona (opcional)
    $propiedad_id = isset($_POST['propiedad_id']) ? (int)$_POST['propiedad_id'] : null;

    // Verificar si es un video subido o una URL externa
    $es_url_externa = isset($_POST['es_url_externa']) && $_POST['es_url_externa'] === '1';
    $url_externa = isset($_POST['url_externa']) ? trim($_POST['url_externa']) : null;
    $titulo = isset($_POST['titulo']) ? trim($_POST['titulo']) : null;
    $descripcion = isset($_POST['descripcion']) ? trim($_POST['descripcion']) : null;

    $uploaded_videos = [];
    $errors = [];

    if ($es_url_externa) {
        // Manejar URL externa (YouTube, Vimeo, etc.)
        if (empty($url_externa)) {
            throw new Exception('La URL externa es requerida');
        }

        // Validar y procesar URL externa
        $video_data = procesarUrlExterna($url_externa);
        
        if (!$video_data) {
            throw new Exception('No se pudo procesar la URL externa. Asegúrate de que sea una URL válida de YouTube o Vimeo');
        }

        // Guardar en la base de datos
        $sql = "INSERT INTO videos_propiedades (
            propiedad_id, ruta, tipo, tamanio, nombre_archivo, titulo, descripcion,
            es_url_externa, url_externa, thumbnail, orden, activo, created_at
        ) VALUES (
            :propiedad_id, :ruta, :tipo, :tamanio, :nombre_archivo, :titulo, :descripcion,
            1, :url_externa, :thumbnail, 0, 1, NOW()
        )";

        $stmt = $conn->prepare($sql);
        $stmt->bindParam(':propiedad_id', $propiedad_id);
        $stmt->bindParam(':ruta', $video_data['ruta']);
        $stmt->bindParam(':tipo', $video_data['tipo']);
        $stmt->bindParam(':tamanio', $video_data['tamanio']);
        $stmt->bindParam(':nombre_archivo', $video_data['nombre_archivo']);
        $stmt->bindParam(':titulo', $titulo);
        $stmt->bindParam(':descripcion', $descripcion);
        $stmt->bindParam(':url_externa', $url_externa);
        $stmt->bindParam(':thumbnail', $video_data['thumbnail']);

        if ($stmt->execute()) {
            $video_id = $conn->lastInsertId();
            $uploaded_videos[] = [
                'id' => $video_id,
                'ruta' => $video_data['ruta'],
                'nombre_archivo' => $video_data['nombre_archivo'],
                'tipo' => $video_data['tipo'],
                'tamanio' => $video_data['tamanio'],
                'es_url_externa' => 1,
                'url_externa' => $url_externa,
                'thumbnail' => $video_data['thumbnail'],
                'titulo' => $titulo,
                'descripcion' => $descripcion
            ];
        } else {
            throw new Exception('Error al guardar el video en la base de datos');
        }
    } else {
        // Manejar video subido
        if (!isset($_FILES['video'])) {
            throw new Exception('No se ha enviado ningún video');
        }

        $file = $_FILES['video'];

        // Verificar que no haya errores en la subida
        if ($file['error'] !== UPLOAD_ERR_OK) {
            $error = match($file['error']) {
                UPLOAD_ERR_INI_SIZE => 'El archivo excede el tamaño máximo permitido por PHP (máximo 50MB)',
                UPLOAD_ERR_FORM_SIZE => 'El archivo excede el tamaño máximo permitido por el formulario (máximo 50MB)',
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
        $uploadDir = __DIR__ . '/../../uploads/propiedades/videos';
        
        // Crear el directorio si no existe
        if (!file_exists($uploadDir)) {
            if (!mkdir($uploadDir, 0755, true)) {
                throw new Exception('No se pudo crear el directorio de uploads: ' . $uploadDir);
            }
        }
        
        // Verificar permisos de escritura
        if (!is_writable($uploadDir)) {
            chmod($uploadDir, 0755);
            if (!is_writable($uploadDir)) {
                throw new Exception('El directorio de uploads no tiene permisos de escritura');
            }
        }

        $fileName = $file['name'];

        // Verificar tamaño (máximo 50MB para videos)
        $maxSize = 50 * 1024 * 1024; // 50MB
        if ($file['size'] > $maxSize) {
            throw new Exception('El archivo es demasiado grande (máximo 50MB)');
        }

        // Verificar tipo de archivo
        $allowed_types = ['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime', 'video/x-msvideo'];
        if (!in_array($file['type'], $allowed_types)) {
            throw new Exception('Tipo de archivo no permitido. Solo se permiten MP4, WebM, OGG, MOV y AVI');
        }

        // Generar nombre único para el archivo
        $extension = pathinfo($fileName, PATHINFO_EXTENSION);
        $uniqueName = uniqid() . '_' . time() . '.' . $extension;
        $filePath = $uploadDir . '/' . $uniqueName;
        $relativePath = 'uploads/propiedades/videos/' . $uniqueName;

        // Mover el archivo
        if (!move_uploaded_file($file['tmp_name'], $filePath)) {
            throw new Exception('Error al mover el archivo subido');
        }

        // Guardar en la base de datos
        $sql = "INSERT INTO videos_propiedades (
            propiedad_id, ruta, tipo, tamanio, nombre_archivo, titulo, descripcion,
            es_url_externa, orden, activo, created_at
        ) VALUES (
            :propiedad_id, :ruta, :tipo, :tamanio, :nombre_archivo, :titulo, :descripcion,
            0, 0, 1, NOW()
        )";

        $stmt = $conn->prepare($sql);
        $stmt->bindParam(':propiedad_id', $propiedad_id);
        $stmt->bindParam(':ruta', $relativePath);
        $stmt->bindParam(':tipo', $file['type']);
        $stmt->bindParam(':tamanio', $file['size']);
        $stmt->bindParam(':nombre_archivo', $fileName);
        $stmt->bindParam(':titulo', $titulo);
        $stmt->bindParam(':descripcion', $descripcion);

        if ($stmt->execute()) {
            $video_id = $conn->lastInsertId();
            $uploaded_videos[] = [
                'id' => $video_id,
                'ruta' => $relativePath,
                'nombre_archivo' => $fileName,
                'tipo' => $file['type'],
                'tamanio' => $file['size'],
                'es_url_externa' => 0,
                'titulo' => $titulo,
                'descripcion' => $descripcion
            ];
        } else {
            // Si falla la inserción en la BD, eliminar el archivo físico
            if (file_exists($filePath)) {
                unlink($filePath);
            }
            throw new Exception('Error al guardar el video en la base de datos');
        }
    }

    handleSuccess([
        'uploaded_videos' => $uploaded_videos,
        'summary' => [
            'total_videos' => count($uploaded_videos),
            'uploaded_count' => count($uploaded_videos)
        ]
    ], 'Video subido exitosamente');

} catch (Exception $e) {
    error_log("Error en upload_video.php: " . $e->getMessage());
    handleError('Error al subir video: ' . $e->getMessage(), 500);
}

/**
 * Procesa una URL externa de video (YouTube, Vimeo, etc.)
 * @param string $url URL del video
 * @return array|false Datos del video o false si no se puede procesar
 */
function procesarUrlExterna($url) {
    // YouTube
    if (preg_match('/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/', $url, $matches)) {
        $video_id = $matches[1];
        return [
            'ruta' => 'youtube://' . $video_id,
            'tipo' => 'video/youtube',
            'tamanio' => 0,
            'nombre_archivo' => 'YouTube Video',
            'thumbnail' => 'https://img.youtube.com/vi/' . $video_id . '/maxresdefault.jpg'
        ];
    }
    
    // Vimeo
    if (preg_match('/vimeo\.com\/(?:.*\/)?(\d+)/', $url, $matches)) {
        $video_id = $matches[1];
        // Obtener thumbnail de Vimeo (requiere API, por ahora usamos una URL genérica)
        return [
            'ruta' => 'vimeo://' . $video_id,
            'tipo' => 'video/vimeo',
            'tamanio' => 0,
            'nombre_archivo' => 'Vimeo Video',
            'thumbnail' => 'https://vumbnail.com/' . $video_id . '.jpg'
        ];
    }
    
    // Si no es YouTube ni Vimeo, pero parece una URL válida
    if (filter_var($url, FILTER_VALIDATE_URL)) {
        return [
            'ruta' => $url,
            'tipo' => 'video/external',
            'tamanio' => 0,
            'nombre_archivo' => 'Video Externo',
            'thumbnail' => null
        ];
    }
    
    return false;
}
?>

