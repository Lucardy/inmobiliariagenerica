<?php
/**
 * Genera sitemap.xml dinámicamente
 * Endpoint: /api/endpoints/sitemap.php
 */
require_once __DIR__ . '/../../init_hosting.php';

header('Content-Type: application/xml; charset=utf-8');

try {
    $conn = testDatabaseConnection();
    $baseUrl = 'https://inmobiliariacip.com.ar';
    
    // Obtener todas las propiedades activas
    $sql = "SELECT id, updated_at FROM propiedades WHERE activa = 1 ORDER BY updated_at DESC";
    $stmt = $conn->prepare($sql);
    $stmt->execute();
    $propiedades = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    // Generar XML
    $xml = '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
    $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"' . "\n";
    $xml .= '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">' . "\n";
    
    // Página principal
    $xml .= '  <url>' . "\n";
    $xml .= '    <loc>' . htmlspecialchars($baseUrl . '/') . '</loc>' . "\n";
    $xml .= '    <lastmod>' . date('Y-m-d') . '</lastmod>' . "\n";
    $xml .= '    <changefreq>daily</changefreq>' . "\n";
    $xml .= '    <priority>1.0</priority>' . "\n";
    $xml .= '  </url>' . "\n";
    
    // Página de catálogo
    $xml .= '  <url>' . "\n";
    $xml .= '    <loc>' . htmlspecialchars($baseUrl . '/propiedades') . '</loc>' . "\n";
    $xml .= '    <lastmod>' . date('Y-m-d') . '</lastmod>' . "\n";
    $xml .= '    <changefreq>daily</changefreq>' . "\n";
    $xml .= '    <priority>0.9</priority>' . "\n";
    $xml .= '  </url>' . "\n";
    
    // Páginas estáticas
    $paginasEstaticas = [
        ['url' => '/nosotros', 'priority' => '0.7'],
        ['url' => '/constructora', 'priority' => '0.7'],
        ['url' => '/vender-propiedad', 'priority' => '0.8'],
        ['url' => '/mapa-propiedades', 'priority' => '0.8']
    ];
    
    foreach ($paginasEstaticas as $pagina) {
        $xml .= '  <url>' . "\n";
        $xml .= '    <loc>' . htmlspecialchars($baseUrl . $pagina['url']) . '</loc>' . "\n";
        $xml .= '    <lastmod>' . date('Y-m-d') . '</lastmod>' . "\n";
        $xml .= '    <changefreq>monthly</changefreq>' . "\n";
        $xml .= '    <priority>' . $pagina['priority'] . '</priority>' . "\n";
        $xml .= '  </url>' . "\n";
    }
    
    // Propiedades
    foreach ($propiedades as $propiedad) {
        $lastmod = $propiedad['updated_at'] ? date('Y-m-d', strtotime($propiedad['updated_at'])) : date('Y-m-d');
        $xml .= '  <url>' . "\n";
        $xml .= '    <loc>' . htmlspecialchars($baseUrl . '/propiedades/' . $propiedad['id']) . '</loc>' . "\n";
        $xml .= '    <lastmod>' . $lastmod . '</lastmod>' . "\n";
        $xml .= '    <changefreq>weekly</changefreq>' . "\n";
        $xml .= '    <priority>0.8</priority>' . "\n";
        $xml .= '  </url>' . "\n";
    }
    
    $xml .= '</urlset>';
    
    echo $xml;
    
} catch (Exception $e) {
    error_log("Error generando sitemap: " . $e->getMessage());
    http_response_code(500);
    echo '<?xml version="1.0" encoding="UTF-8"?><error>Error al generar sitemap</error>';
}
?>

