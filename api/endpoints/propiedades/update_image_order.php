<?php
// Configurar CORS primero
header('Content-Type: application/json');

// Configurar CORS
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';

// Orígenes permitidos
$allowed_origins = [
    'https://inmobiliariacip.com',
    'https://www.inmobiliariacip.com',
    'http://localhost:5173',
    'http://localhost:5174',
    'http://localhost:3000',
    'http://localhost:4173',
    'http://localhost/inmobiliariagenerica',
    'http://127.0.0.1:5173',
    'http://127.0.0.1:5174',
    'http://127.0.0.1:3000',
    'http://127.0.0.1:4173'
];

if (in_array($origin, $allowed_origins)) {
    header("Access-Control-Allow-Origin: " . $origin);
} else {
    // Para desarrollo, permitir cualquier origen localhost
    if (strpos($origin, 'localhost') !== false || strpos($origin, '127.0.0.1') !== false) {
        header("Access-Control-Allow-Origin: " . $origin);
    } else {
        // Para producción, usar el dominio principal
        header("Access-Control-Allow-Origin: https://inmobiliariacip.com");
    }
}

header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Max-Age: 3600");

// Manejar preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . '/../../config/database.php';

try {
    // Verificar que sea una petición POST
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        throw new Exception('Método no permitido');
    }

    // Obtener datos del cuerpo de la petición
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!$input) {
        throw new Exception('Datos JSON inválidos');
    }

    // Validar datos requeridos
    if (!isset($input['propiedad_id']) || !isset($input['imagenes_orden'])) {
        throw new Exception('Faltan datos requeridos: propiedad_id y imagenes_orden');
    }

    $propiedadId = (int)$input['propiedad_id'];
    $imagenesOrden = $input['imagenes_orden'];

    if (!is_array($imagenesOrden) || empty($imagenesOrden)) {
        throw new Exception('imagenes_orden debe ser un array no vacío');
    }

    // Validar que todos los elementos tengan id y orden
    foreach ($imagenesOrden as $imagen) {
        if (!isset($imagen['id']) || !isset($imagen['orden'])) {
            throw new Exception('Cada imagen debe tener id y orden');
        }
    }

    // Obtener conexión a la base de datos
    $database = new Database();
    $pdo = $database->getConnection();
    
    if (!$pdo) {
        throw new Exception('Error de conexión a la base de datos');
    }

    // Iniciar transacción
    $pdo->beginTransaction();

    try {
        // Actualizar el orden de todas las imágenes
        // Primero actualizar el propiedad_id si es necesario, luego el orden
        $stmtUpdate = $pdo->prepare("
            UPDATE imagenes_propiedades 
            SET orden = ?, propiedad_id = ? 
            WHERE id = ?
        ");

        foreach ($imagenesOrden as $imagen) {
            $imagenId = (int)$imagen['id'];
            $orden = (int)$imagen['orden'];
            
            // Verificar primero que la imagen existe
            $checkStmt = $pdo->prepare("SELECT id FROM imagenes_propiedades WHERE id = ?");
            $checkStmt->execute([$imagenId]);
            $exists = $checkStmt->fetch(PDO::FETCH_ASSOC);
            
            if (!$exists) {
                throw new Exception("La imagen con ID: $imagenId no existe en la base de datos");
            }
            
            // Actualizar orden y propiedad_id en una sola operación
            $stmtUpdate->execute([$orden, $propiedadId, $imagenId]);
            
            if ($stmtUpdate->rowCount() === 0) {
                // Si no se actualizó ninguna fila, puede ser que el valor ya sea el mismo
                // Verificar el estado actual
                $verifyStmt = $pdo->prepare("
                    SELECT orden, propiedad_id 
                    FROM imagenes_propiedades 
                    WHERE id = ?
                ");
                $verifyStmt->execute([$imagenId]);
                $current = $verifyStmt->fetch(PDO::FETCH_ASSOC);
                
                if ($current) {
                    // Si el orden ya es el correcto, no es un error
                    if ($current['orden'] == $orden && $current['propiedad_id'] == $propiedadId) {
                        continue; // Saltar esta imagen, ya está actualizada
                    }
                    
                    // Si llegamos aquí, hay un problema
                    error_log("No se pudo actualizar imagen ID: $imagenId. Estado actual: orden={$current['orden']}, propiedad_id={$current['propiedad_id']}. Intentando: orden=$orden, propiedad_id=$propiedadId");
                    
                    // Intentar una actualización más directa
                    $directStmt = $pdo->prepare("
                        UPDATE imagenes_propiedades 
                        SET orden = ?, propiedad_id = ? 
                        WHERE id = ?
                    ");
                    $directStmt->execute([$orden, $propiedadId, $imagenId]);
                    
                    if ($directStmt->rowCount() === 0) {
                        throw new Exception("No se pudo actualizar la imagen con ID: $imagenId. Estado actual: orden={$current['orden']}, propiedad_id={$current['propiedad_id']}");
                    }
                } else {
                    throw new Exception("La imagen con ID: $imagenId no se encontró después de verificar");
                }
            }
        }

        // Confirmar transacción
        $pdo->commit();

        // Log de la operación
        error_log("Orden de imágenes actualizado para propiedad ID: $propiedadId - Imágenes actualizadas: " . count($imagenesOrden));

        echo json_encode([
            'success' => true,
            'message' => 'Orden de imágenes actualizado correctamente',
            'data' => [
                'propiedad_id' => $propiedadId,
                'imagenes_actualizadas' => count($imagenesOrden)
            ]
        ]);

    } catch (Exception $e) {
        // Rollback en caso de error
        $pdo->rollBack();
        throw $e;
    }

} catch (Exception $e) {
    // Log del error
    error_log("Error actualizando orden de imágenes: " . $e->getMessage() . " en " . $e->getFile() . ":" . $e->getLine());

    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Error al actualizar el orden de las imágenes',
        'error' => $e->getMessage()
    ]);
}
?>




