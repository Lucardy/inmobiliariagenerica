<?php
// Configurar CORS manualmente
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

// Manejar preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

try {
    // Obtener la URL del parámetro GET
    $url = $_GET['url'] ?? '';
    
    if (empty($url)) {
        http_response_code(400);
        echo json_encode(['error' => 'URL no proporcionada']);
        exit();
    }
    
    // Limpiar la URL
    $url = trim($url);
    if (strpos($url, '@') === 0) {
        $url = substr($url, 1);
    }
    
    // Si no tiene protocolo, agregar https://
    if (!preg_match('/^https?:\/\//', $url)) {
        $url = 'https://' . $url;
    }
    
    // Convertir la URL a formato embed
    $embedUrl = convertToEmbedUrl($url);
    
    echo json_encode([
        'success' => true,
        'originalUrl' => $url,
        'embedUrl' => $embedUrl,
        'message' => 'URL convertida exitosamente'
    ]);
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Error al convertir URL: ' . $e->getMessage()]);
}

function convertToEmbedUrl($url) {
    // Extraer coordenadas de la URL
    $coords = extractCoordinates($url);
    
    if ($coords) {
        // Crear URL de embed con las coordenadas reales
        $embedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.0!2d{$coords['lng']}!3d{$coords['lat']}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDM2JzEzLjMiUyA1OMKwMjInNTQuMCJX!5e0!3m2!1ses-419!2sar!4v1";
        return $embedUrl;
    }
    
    // URLs de búsqueda
    if (strpos($url, '/search/') !== false) {
        return str_replace('/search/', '/embed/', $url);
    }
    
    // URLs de place
    if (strpos($url, '/place/') !== false) {
        return str_replace('/place/', '/embed/place/', $url);
    }
    
    // URLs que ya contienen /maps/ pero no /embed/
    if (strpos($url, '/maps/') !== false && strpos($url, '/embed/') === false) {
        return str_replace('/maps/', '/maps/embed/', $url);
    }
    
    // Fallback: usar coordenadas por defecto (San Luis, Argentina)
    return "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.0!2d-65.0081529!3d-32.4150236!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDM2JzEzLjMiUyA1OMKwMjInNTQuMCJX!5e0!3m2!1ses-419!2sar!4v1";
}

function extractCoordinates($url) {
    // Extraer coordenadas de URLs con @
    if (preg_match('/@(-?\d+\.\d+),(-?\d+\.\d+)/', $url, $matches)) {
        return [
            'lat' => $matches[1],
            'lng' => $matches[2]
        ];
    }
    
    // También buscar coordenadas en otros formatos
    if (preg_match('/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/', $url, $matches)) {
        return [
            'lat' => $matches[1],
            'lng' => $matches[2]
        ];
    }
    
    return null;
}
?>
