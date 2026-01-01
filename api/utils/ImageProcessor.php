<?php
/**
 * ImageProcessor - Procesador avanzado de imágenes
 * Genera múltiples tamaños, comprime y optimiza imágenes
 */
require_once __DIR__ . '/ImageHandler.php';

class ImageProcessor {
    private $uploadDir;
    private $subfolder;
    private $useGD;
    
    // Tamaños predefinidos
    const SIZE_THUMBNAIL = ['width' => 300, 'height' => 200, 'quality' => 80];
    const SIZE_MEDIUM = ['width' => 800, 'height' => 600, 'quality' => 85];
    const SIZE_LARGE = ['width' => 1920, 'height' => 1080, 'quality' => 90];
    
    // Formatos soportados
    private $supportedFormats = ['jpeg', 'jpg', 'png', 'webp'];
    
    public function __construct($uploadDir, $subfolder = 'propiedades') {
        $this->uploadDir = rtrim($uploadDir, '/\\') . DIRECTORY_SEPARATOR;
        $this->subfolder = $subfolder;
        $this->useGD = extension_loaded('gd');
        
        if (!$this->useGD) {
            error_log('ImageProcessor: La extensión GD no está habilitada');
        }
        
        // Crear subdirectorios para diferentes tamaños
        $this->createSizeDirectories();
    }
    
    /**
     * Crea los directorios necesarios para los diferentes tamaños
     */
    private function createSizeDirectories() {
        $sizes = ['thumbnail', 'medium', 'large', 'original'];
        foreach ($sizes as $size) {
            $dir = $this->uploadDir . $size . DIRECTORY_SEPARATOR;
            if (!file_exists($dir)) {
                mkdir($dir, 0755, true);
            }
        }
    }
    
    /**
     * Procesa una imagen y genera múltiples tamaños
     * @param array $file - Archivo subido ($_FILES)
     * @param bool $generateWebP - Si generar versión WebP
     * @return array - Rutas de todas las imágenes generadas
     */
    public function processImage($file, $generateWebP = true) {
        if (!$this->useGD) {
            // Fallback: usar ImageHandler básico
            $handler = new ImageHandler($this->uploadDir, $this->subfolder);
            $path = $handler->uploadImage($file);
            return [
                'original' => $path,
                'large' => $path,
                'medium' => $path,
                'thumbnail' => $path,
                'webp' => null
            ];
        }
        
        // Validar archivo
        if (!isset($file) || !is_array($file)) {
            throw new Exception('No se proporcionó ningún archivo');
        }
        
        // Generar nombre base único
        $extension = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));
        $baseName = uniqid() . '_' . time();
        
        // Cargar imagen original
        $originalImage = $this->loadImage($file['tmp_name'], $file['type']);
        if (!$originalImage) {
            throw new Exception('Error al cargar la imagen');
        }
        
        $originalWidth = imagesx($originalImage);
        $originalHeight = imagesy($originalImage);
        
        $results = [];
        
        // Guardar original
        $originalPath = $this->saveImage(
            $originalImage,
            $this->uploadDir . 'original' . DIRECTORY_SEPARATOR . $baseName . '.' . $extension,
            $file['type'],
            95 // Alta calidad para original
        );
        $results['original'] = 'uploads/' . $this->subfolder . '/original/' . basename($originalPath);
        
        // Generar tamaños
        $results['large'] = $this->generateSize(
            $originalImage,
            $baseName,
            $extension,
            self::SIZE_LARGE,
            $file['type'],
            $originalWidth,
            $originalHeight
        );
        
        $results['medium'] = $this->generateSize(
            $originalImage,
            $baseName,
            $extension,
            self::SIZE_MEDIUM,
            $file['type'],
            $originalWidth,
            $originalHeight
        );
        
        $results['thumbnail'] = $this->generateSize(
            $originalImage,
            $baseName,
            $extension,
            self::SIZE_THUMBNAIL,
            $file['type'],
            $originalWidth,
            $originalHeight
        );
        
        // Generar WebP si está soportado
        $results['webp'] = null;
        if ($generateWebP && function_exists('imagewebp')) {
            try {
                $webpPath = $this->uploadDir . 'large' . DIRECTORY_SEPARATOR . $baseName . '.webp';
                $webpImage = $this->resizeImage(
                    $originalImage,
                    $originalWidth,
                    $originalHeight,
                    self::SIZE_LARGE['width'],
                    self::SIZE_LARGE['height']
                );
                
                if (imagewebp($webpImage, $webpPath, self::SIZE_LARGE['quality'])) {
                    $results['webp'] = 'uploads/' . $this->subfolder . '/large/' . basename($webpPath);
                }
                imagedestroy($webpImage);
            } catch (Exception $e) {
                error_log('Error generando WebP: ' . $e->getMessage());
            }
        }
        
        imagedestroy($originalImage);
        
        return $results;
    }
    
    /**
     * Carga una imagen desde un archivo
     */
    private function loadImage($tmpName, $mimeType) {
        if (!file_exists($tmpName)) {
            return false;
        }
        
        switch ($mimeType) {
            case 'image/jpeg':
            case 'image/jpg':
                return imagecreatefromjpeg($tmpName);
            case 'image/png':
                return imagecreatefrompng($tmpName);
            case 'image/webp':
                return imagecreatefromwebp($tmpName);
            case 'image/avif':
                if (function_exists('imagecreatefromavif')) {
                    return imagecreatefromavif($tmpName);
                }
                break;
        }
        
        return false;
    }
    
    /**
     * Genera un tamaño específico de imagen
     */
    private function generateSize($sourceImage, $baseName, $extension, $sizeConfig, $mimeType, $originalWidth, $originalHeight) {
        $resizedImage = $this->resizeImage(
            $sourceImage,
            $originalWidth,
            $originalHeight,
            $sizeConfig['width'],
            $sizeConfig['height']
        );
        
        $sizeDir = $this->getSizeDirectory($sizeConfig);
        $path = $this->uploadDir . $sizeDir . DIRECTORY_SEPARATOR . $baseName . '.' . $extension;
        
        $this->saveImage($resizedImage, $path, $mimeType, $sizeConfig['quality']);
        imagedestroy($resizedImage);
        
        return 'uploads/' . $this->subfolder . '/' . $sizeDir . '/' . basename($path);
    }
    
    /**
     * Redimensiona una imagen manteniendo la proporción
     */
    private function resizeImage($sourceImage, $sourceWidth, $sourceHeight, $targetWidth, $targetHeight) {
        // Calcular dimensiones manteniendo proporción
        $ratio = min($targetWidth / $sourceWidth, $targetHeight / $sourceHeight);
        $newWidth = round($sourceWidth * $ratio);
        $newHeight = round($sourceHeight * $ratio);
        
        // Crear imagen redimensionada
        $resizedImage = imagecreatetruecolor($newWidth, $newHeight);
        
        // Preservar transparencia para PNG
        imagealphablending($resizedImage, false);
        imagesavealpha($resizedImage, true);
        $transparent = imagecolorallocatealpha($resizedImage, 0, 0, 0, 127);
        imagefill($resizedImage, 0, 0, $transparent);
        
        // Redimensionar
        imagecopyresampled(
            $resizedImage, $sourceImage,
            0, 0, 0, 0,
            $newWidth, $newHeight,
            $sourceWidth, $sourceHeight
        );
        
        return $resizedImage;
    }
    
    /**
     * Guarda una imagen en disco
     */
    private function saveImage($image, $path, $mimeType, $quality) {
        $success = false;
        
        switch ($mimeType) {
            case 'image/jpeg':
            case 'image/jpg':
                $success = imagejpeg($image, $path, $quality);
                break;
            case 'image/png':
                // Para PNG, quality es 0-9, convertir de 0-100
                $pngQuality = round(9 - ($quality / 100) * 9);
                $success = imagepng($image, $path, $pngQuality);
                break;
            case 'image/webp':
                $success = imagewebp($image, $path, $quality);
                break;
            case 'image/avif':
                if (function_exists('imageavif')) {
                    $success = imageavif($image, $path, $quality);
                } else {
                    // Fallback a JPEG
                    $success = imagejpeg($image, $path, $quality);
                }
                break;
        }
        
        return $success ? $path : false;
    }
    
    /**
     * Obtiene el directorio según el tamaño
     */
    private function getSizeDirectory($sizeConfig) {
        if ($sizeConfig['width'] <= self::SIZE_THUMBNAIL['width']) {
            return 'thumbnail';
        } elseif ($sizeConfig['width'] <= self::SIZE_MEDIUM['width']) {
            return 'medium';
        } else {
            return 'large';
        }
    }
    
    /**
     * Elimina todas las versiones de una imagen
     */
    public function deleteImageVersions($baseName) {
        $sizes = ['original', 'large', 'medium', 'thumbnail'];
        $extensions = ['jpg', 'jpeg', 'png', 'webp'];
        $deleted = 0;
        
        foreach ($sizes as $size) {
            $dir = $this->uploadDir . $size . DIRECTORY_SEPARATOR;
            foreach ($extensions as $ext) {
                $pattern = $dir . $baseName . '*.' . $ext;
                $files = glob($pattern);
                foreach ($files as $file) {
                    if (unlink($file)) {
                        $deleted++;
                    }
                }
            }
        }
        
        return $deleted;
    }
    
    /**
     * Obtiene la mejor URL de imagen según el tamaño solicitado
     */
    public static function getImageUrl($basePath, $size = 'medium', $preferWebP = true) {
        // Si prefiere WebP y existe, devolverlo
        if ($preferWebP && function_exists('imagewebp')) {
            $webpPath = str_replace(['.jpg', '.jpeg', '.png'], '.webp', $basePath);
            if (file_exists(__DIR__ . '/../' . $webpPath)) {
                return $webpPath;
            }
        }
        
        // Devolver según tamaño
        $pathParts = explode('/', $basePath);
        $fileName = array_pop($pathParts);
        $folder = implode('/', $pathParts);
        
        $sizeDir = $size === 'thumbnail' ? 'thumbnail' : ($size === 'large' ? 'large' : 'medium');
        
        return $folder . '/' . $sizeDir . '/' . $fileName;
    }
}
?>

