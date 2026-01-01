<?php
require_once __DIR__ . '/../base/BaseController.php';
require_once __DIR__ . '/../config/constants.php';

class ProductoImageController extends BaseController {

    /**
     * Obtener imágenes de un producto
     */
    public function obtenerImagenesProducto($productoId) {
        try {
            $query = "SELECT " . IMAGEN_RUTA . ", " . IMAGEN_NOMBRE_ARCHIVO . ", " . IMAGEN_ES_PRINCIPAL . ", " . IMAGEN_ORDEN . " 
                     FROM " . TABLE_IMAGENES_PRODUCTO . " 
                     WHERE " . IMAGEN_PRODUCTO_ID . " = ? 
                     ORDER BY " . IMAGEN_ORDEN . " ASC";
            $stmt = $this->db->prepare($query);
            $stmt->execute([$productoId]);
            return $stmt->fetchAll(PDO::FETCH_ASSOC);
        } catch (Exception $e) {
            error_log("Error en ProductoImageController::obtenerImagenesProducto: " . $e->getMessage());
            return [];
        }
    }

    /**
     * Agregar imagen a un producto
     */
    public function agregarImagen($productoId, $imagenData) {
        try {
            $sql = "INSERT INTO " . TABLE_IMAGENES_PRODUCTO . " 
                    (" . IMAGEN_PRODUCTO_ID . ", " . IMAGEN_RUTA . ", " . IMAGEN_NOMBRE_ARCHIVO . ", " . IMAGEN_ES_PRINCIPAL . ", " . IMAGEN_ORDEN . ") 
                    VALUES (?, ?, ?, ?, ?)";
            
            $stmt = $this->db->prepare($sql);
            $resultado = $stmt->execute([
                $productoId,
                $imagenData['ruta'],
                $imagenData['nombre_archivo'],
                $imagenData['es_principal'] ?? 0,
                $imagenData['orden'] ?? 0
            ]);

            if ($resultado) {
                return $this->successResponse(['id' => $this->db->lastInsertId()], 'Imagen agregada exitosamente');
            } else {
                return $this->errorResponse('Error al agregar la imagen');
            }

        } catch (Exception $e) {
            return $this->handleError($e, 'ProductoImageController::agregarImagen');
        }
    }

    /**
     * Actualizar imagen de un producto
     */
    public function actualizarImagen($imagenId, $imagenData) {
        try {
            $sql = "UPDATE " . TABLE_IMAGENES_PRODUCTO . " SET 
                    " . IMAGEN_RUTA . " = ?, " . IMAGEN_NOMBRE_ARCHIVO . " = ?, " . IMAGEN_ES_PRINCIPAL . " = ?, " . IMAGEN_ORDEN . " = ?
                    WHERE " . IMAGEN_ID . " = ?";
            
            $stmt = $this->db->prepare($sql);
            $resultado = $stmt->execute([
                $imagenData['ruta'],
                $imagenData['nombre_archivo'],
                $imagenData['es_principal'] ?? 0,
                $imagenData['orden'] ?? 0,
                $imagenId
            ]);

            if ($resultado) {
                return $this->successResponse(null, 'Imagen actualizada exitosamente');
            } else {
                return $this->errorResponse('Error al actualizar la imagen');
            }

        } catch (Exception $e) {
            return $this->handleError($e, 'ProductoImageController::actualizarImagen');
        }
    }

    /**
     * Eliminar imagen de un producto
     */
    public function eliminarImagen($imagenId) {
        try {
            $sql = "DELETE FROM " . TABLE_IMAGENES_PRODUCTO . " WHERE " . IMAGEN_ID . " = ?";
            $stmt = $this->db->prepare($sql);
            $resultado = $stmt->execute([$imagenId]);

            if ($resultado) {
                return $this->successResponse(null, 'Imagen eliminada exitosamente');
            } else {
                return $this->errorResponse('Error al eliminar la imagen');
            }

        } catch (Exception $e) {
            return $this->handleError($e, 'ProductoImageController::eliminarImagen');
        }
    }

    /**
     * Eliminar todas las imágenes de un producto
     */
    public function eliminarImagenesProducto($productoId) {
        try {
            $sql = "DELETE FROM " . TABLE_IMAGENES_PRODUCTO . " WHERE " . IMAGEN_PRODUCTO_ID . " = ?";
            $stmt = $this->db->prepare($sql);
            $stmt->execute([$productoId]);
            return true;
        } catch (Exception $e) {
            error_log("Error en ProductoImageController::eliminarImagenesProducto: " . $e->getMessage());
            throw $e;
        }
    }

    /**
     * Establecer imagen principal
     */
    public function establecerImagenPrincipal($productoId, $imagenId) {
        try {
            return $this->executeTransaction(function() use ($productoId, $imagenId) {
                // Quitar principal de todas las imágenes del producto
                $sql = "UPDATE " . TABLE_IMAGENES_PRODUCTO . " SET " . IMAGEN_ES_PRINCIPAL . " = 0 WHERE " . IMAGEN_PRODUCTO_ID . " = ?";
                $stmt = $this->db->prepare($sql);
                $stmt->execute([$productoId]);

                // Establecer la imagen seleccionada como principal
                $sql = "UPDATE " . TABLE_IMAGENES_PRODUCTO . " SET " . IMAGEN_ES_PRINCIPAL . " = 1 WHERE " . IMAGEN_ID . " = ? AND " . IMAGEN_PRODUCTO_ID . " = ?";
                $stmt = $this->db->prepare($sql);
                $resultado = $stmt->execute([$imagenId, $productoId]);

                if ($resultado) {
                    return $this->successResponse(null, 'Imagen principal establecida exitosamente');
                } else {
                    return $this->errorResponse('Error al establecer la imagen principal');
                }
            });

        } catch (Exception $e) {
            return $this->handleError($e, 'ProductoImageController::establecerImagenPrincipal');
        }
    }

    /**
     * Reordenar imágenes de un producto
     */
    public function reordenarImagenes($productoId, $ordenImagenes) {
        try {
            return $this->executeTransaction(function() use ($productoId, $ordenImagenes) {
                foreach ($ordenImagenes as $orden => $imagenId) {
                    $sql = "UPDATE " . TABLE_IMAGENES_PRODUCTO . " SET " . IMAGEN_ORDEN . " = ? WHERE " . IMAGEN_ID . " = ? AND " . IMAGEN_PRODUCTO_ID . " = ?";
                    $stmt = $this->db->prepare($sql);
                    $stmt->execute([$orden, $imagenId, $productoId]);
                }

                return $this->successResponse(null, 'Imágenes reordenadas exitosamente');
            });

        } catch (Exception $e) {
            return $this->handleError($e, 'ProductoImageController::reordenarImagenes');
        }
    }

    /**
     * Obtener imagen principal de un producto
     */
    public function obtenerImagenPrincipal($productoId) {
        try {
            $query = "SELECT " . IMAGEN_RUTA . ", " . IMAGEN_NOMBRE_ARCHIVO . " 
                     FROM " . TABLE_IMAGENES_PRODUCTO . " 
                     WHERE " . IMAGEN_PRODUCTO_ID . " = ? AND " . IMAGEN_ES_PRINCIPAL . " = 1 
                     LIMIT 1";
            $stmt = $this->db->prepare($query);
            $stmt->execute([$productoId]);
            $imagen = $stmt->fetch(PDO::FETCH_ASSOC);

            if (!$imagen) {
                // Si no hay imagen principal, obtener la primera
                $query = "SELECT " . IMAGEN_RUTA . ", " . IMAGEN_NOMBRE_ARCHIVO . " 
                         FROM " . TABLE_IMAGENES_PRODUCTO . " 
                         WHERE " . IMAGEN_PRODUCTO_ID . " = ? 
                         ORDER BY " . IMAGEN_ORDEN . " ASC 
                         LIMIT 1";
                $stmt = $this->db->prepare($query);
                $stmt->execute([$productoId]);
                $imagen = $stmt->fetch(PDO::FETCH_ASSOC);
            }

            return $imagen;

        } catch (Exception $e) {
            error_log("Error en ProductoImageController::obtenerImagenPrincipal: " . $e->getMessage());
            return null;
        }
    }
}
