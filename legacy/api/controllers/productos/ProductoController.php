<?php
require_once __DIR__ . '/../base/BaseController.php';
require_once __DIR__ . '/../models/Producto.php';
require_once __DIR__ . '/../config/constants.php';
require_once __DIR__ . '/ProductoImageController.php';

class ProductoController extends BaseController {
    private $modelo;

    public function __construct() {
        parent::__construct();
        $this->modelo = new Producto($this->db);
    }

    public function obtenerTodos() {
        try {
            $query = "SELECT p.*, c." . PRODUCTO_NOMBRE . " as categoria_nombre 
                     FROM " . TABLE_PRODUCTOS . " p 
                     LEFT JOIN " . TABLE_CATEGORIAS . " c ON p." . PRODUCTO_CATEGORIA_ID . " = c." . PRODUCTO_ID . " 
                     ORDER BY p." . PRODUCTO_CREATED_AT . " DESC";
            
            $stmt = $this->db->prepare($query);
            $stmt->execute();
            
            $productos = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            // Obtener imágenes para cada producto
            $imageController = new ProductoImageController($this->db);
            foreach ($productos as &$producto) {
                $producto['imagenes'] = $imageController->obtenerImagenesProducto($producto[PRODUCTO_ID]);
            }

            return $this->successResponse($productos, 'Productos obtenidos exitosamente');
        } catch (Exception $e) {
            return $this->handleError($e, 'ProductoController::obtenerTodos');
        }
    }

    public function obtenerPorId($id) {
        try {
            $query = "SELECT p.*, c." . PRODUCTO_NOMBRE . " as categoria_nombre 
                     FROM " . TABLE_PRODUCTOS . " p 
                     LEFT JOIN " . TABLE_CATEGORIAS . " c ON p." . PRODUCTO_CATEGORIA_ID . " = c." . PRODUCTO_ID . " 
                     WHERE p." . PRODUCTO_ID . " = ?";
            
            $stmt = $this->db->prepare($query);
            $stmt->execute([$id]);
            
            $producto = $stmt->fetch(PDO::FETCH_ASSOC);
            
            if (!$producto) {
                return $this->errorResponse('Producto no encontrado');
            }

            // Obtener imágenes del producto
            $imageController = new ProductoImageController($this->db);
            $producto['imagenes'] = $imageController->obtenerImagenesProducto($id);

            return $this->successResponse($producto, 'Producto obtenido exitosamente');
        } catch (Exception $e) {
            return $this->handleError($e, 'ProductoController::obtenerPorId');
        }
    }

    public function crear($datos) {
        try {
            // Validar datos básicos
            $validation = $this->validarDatosProducto($datos);
            if (!$validation['success']) {
                return $validation;
            }

            return $this->executeTransaction(function() use ($datos) {
                // Usar el modelo para crear el producto
                $resultado = $this->modelo->crear($datos);
                
                if ($resultado) {
                    return $this->successResponse(['id' => $resultado], 'Producto creado exitosamente');
                } else {
                    return $this->errorResponse('Error al crear el producto');
                }
            });

        } catch (Exception $e) {
            return $this->handleError($e, 'ProductoController::crear');
        }
    }

    public function actualizar($id, $datos) {
        try {
            // Verificar que el producto existe
            $exists = $this->checkRecordExists(TABLE_PRODUCTOS, $id, PRODUCTO_ID);
            if (!$exists['success']) {
                return $exists;
            }

            // Validar datos
            $validation = $this->validarDatosProducto($datos, $id);
            if (!$validation['success']) {
                return $validation;
            }

            return $this->executeTransaction(function() use ($id, $datos) {
                // Usar el modelo para actualizar el producto
                $resultado = $this->modelo->actualizar($id, $datos);
                
                if ($resultado) {
                    return $this->successResponse(null, 'Producto actualizado exitosamente');
                } else {
                    return $this->errorResponse('Error al actualizar el producto');
                }
            });

        } catch (Exception $e) {
            return $this->handleError($e, 'ProductoController::actualizar');
        }
    }

    public function eliminar($id) {
        try {
            // Verificar que el producto existe
            $exists = $this->checkRecordExists(TABLE_PRODUCTOS, $id, PRODUCTO_ID);
            if (!$exists['success']) {
                return $exists;
            }

            return $this->executeTransaction(function() use ($id) {
                // Eliminar imágenes del producto
                $imageController = new ProductoImageController($this->db);
                $imageController->eliminarImagenesProducto($id);

                // Eliminar el producto
                $resultado = $this->modelo->eliminar($id);
                
                if ($resultado) {
                    return $this->successResponse(null, 'Producto eliminado exitosamente');
                } else {
                    return $this->errorResponse('Error al eliminar el producto');
                }
            });

        } catch (Exception $e) {
            return $this->handleError($e, 'ProductoController::eliminar');
        }
    }

    /**
     * Validar datos de producto
     */
    private function validarDatosProducto($datos, $id = null) {
        $errores = [];

        // Campos requeridos
        $camposRequeridos = [PRODUCTO_NOMBRE, PRODUCTO_CATEGORIA_ID, PRODUCTO_PRECIO];
        foreach ($camposRequeridos as $campo) {
            if (!isset($datos[$campo]) || empty($datos[$campo])) {
                $errores[$campo] = "El campo {$campo} es requerido";
            }
        }

        // Validaciones específicas
        if (isset($datos[PRODUCTO_PRECIO]) && (!is_numeric($datos[PRODUCTO_PRECIO]) || $datos[PRODUCTO_PRECIO] < 0)) {
            $errores[PRODUCTO_PRECIO] = "El precio debe ser un número positivo";
        }

        if (isset($datos[PRODUCTO_CATEGORIA_ID]) && (!is_numeric($datos[PRODUCTO_CATEGORIA_ID]) || $datos[PRODUCTO_CATEGORIA_ID] < 1)) {
            $errores[PRODUCTO_CATEGORIA_ID] = "La categoría no es válida";
        }

        if (!empty($errores)) {
            return $this->errorResponse('Datos inválidos', $errores);
        }

        return $this->successResponse();
    }
}
