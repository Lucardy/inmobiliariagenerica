<?php

require_once __DIR__ . '/../models/Ubicacion.php';
require_once __DIR__ . '/../utils/Response.php';

class UbicacionController {
    private $ubicacion;
    
    public function __construct($db) {
        $this->ubicacion = new Ubicacion($db);
    }
    
    /**
     * Obtener todas las ubicaciones
     */
    public function getAll() {
        try {
            $ubicaciones = $this->ubicacion->getAll();
            Response::success($ubicaciones, 'Ubicaciones obtenidas correctamente');
        } catch (Exception $e) {
            Response::error('Error al obtener ubicaciones: ' . $e->getMessage());
        }
    }
    
    /**
     * Obtener ubicaciones por tipo
     */
    public function getByTipo($tipo) {
        try {
            $ubicaciones = $this->ubicacion->getByTipo($tipo);
            Response::success($ubicaciones, 'Ubicaciones obtenidas correctamente');
        } catch (Exception $e) {
            Response::error('Error al obtener ubicaciones: ' . $e->getMessage());
        }
    }
    
    /**
     * Obtener ubicaciones hijas
     */
    public function getHijas($parentId) {
        try {
            $ubicaciones = $this->ubicacion->getHijas($parentId);
            Response::success($ubicaciones, 'Ubicaciones hijas obtenidas correctamente');
        } catch (Exception $e) {
            Response::error('Error al obtener ubicaciones hijas: ' . $e->getMessage());
        }
    }
    
    /**
     * Obtener ubicación por ID
     */
    public function getById($id) {
        try {
            $ubicacion = $this->ubicacion->getById($id);
            if ($ubicacion) {
                Response::success($ubicacion, 'Ubicación obtenida correctamente');
            } else {
                Response::error('Ubicación no encontrada', null, 404);
            }
        } catch (Exception $e) {
            Response::error('Error al obtener ubicación: ' . $e->getMessage());
        }
    }
    
    /**
     * Obtener jerarquía completa
     */
    public function getJerarquia($id) {
        try {
            $jerarquia = $this->ubicacion->getJerarquia($id);
            if ($jerarquia) {
                Response::success($jerarquia, 'Jerarquía obtenida correctamente');
            } else {
                Response::error('Ubicación no encontrada', null, 404);
            }
        } catch (Exception $e) {
            Response::error('Error al obtener jerarquía: ' . $e->getMessage());
        }
    }
    
    /**
     * Obtener árbol de ubicaciones
     */
    public function getArbol() {
        try {
            $arbol = $this->ubicacion->getArbol();
            Response::success($arbol, 'Árbol de ubicaciones obtenido correctamente');
        } catch (Exception $e) {
            Response::error('Error al obtener árbol de ubicaciones: ' . $e->getMessage());
        }
    }
    
    /**
     * Crear nueva ubicación
     */
    public function crear($datos) {
        try {
            // Validar datos requeridos
            if (empty($datos['nombre']) || empty($datos['tipo'])) {
                Response::error('Nombre y tipo son requeridos');
                return;
            }
            
            // Validar tipo
            $tiposValidos = ['provincia', 'ciudad', 'barrio', 'zona'];
            if (!in_array($datos['tipo'], $tiposValidos)) {
                Response::error('Tipo de ubicación inválido');
                return;
            }
            
            // Validar parent_id si es necesario
            if ($datos['tipo'] !== 'provincia' && empty($datos['parent_id'])) {
                Response::error('Parent ID es requerido para ubicaciones que no son provincias');
                return;
            }
            
            $resultado = $this->ubicacion->crear($datos);
            if ($resultado) {
                Response::success(null, 'Ubicación creada correctamente');
            } else {
                Response::error('Error al crear ubicación');
            }
        } catch (Exception $e) {
            Response::error('Error al crear ubicación: ' . $e->getMessage());
        }
    }
    
    /**
     * Actualizar ubicación
     */
    public function actualizar($id, $datos) {
        try {
            // Validar que la ubicación existe
            $ubicacion = $this->ubicacion->getById($id);
            if (!$ubicacion) {
                Response::error('Ubicación no encontrada', null, 404);
                return;
            }
            
            // Validar datos requeridos
            if (empty($datos['nombre']) || empty($datos['tipo'])) {
                Response::error('Nombre y tipo son requeridos');
                return;
            }
            
            $resultado = $this->ubicacion->actualizar($id, $datos);
            if ($resultado) {
                Response::success(null, 'Ubicación actualizada correctamente');
            } else {
                Response::error('Error al actualizar ubicación');
            }
        } catch (Exception $e) {
            Response::error('Error al actualizar ubicación: ' . $e->getMessage());
        }
    }
    
    /**
     * Eliminar ubicación
     */
    public function eliminar($id) {
        try {
            // Validar que la ubicación existe
            $ubicacion = $this->ubicacion->getById($id);
            if (!$ubicacion) {
                Response::error('Ubicación no encontrada', null, 404);
                return;
            }
            
            $resultado = $this->ubicacion->eliminar($id);
            if ($resultado) {
                Response::success(null, 'Ubicación eliminada correctamente');
            } else {
                Response::error('Error al eliminar ubicación');
            }
        } catch (Exception $e) {
            Response::error('Error al eliminar ubicación: ' . $e->getMessage());
        }
    }
    
    /**
     * Buscar ubicaciones
     */
    public function buscar($termino, $tipo = null) {
        try {
            if (empty($termino)) {
                Response::error('Término de búsqueda requerido');
                return;
            }
            
            $ubicaciones = $this->ubicacion->buscar($termino, $tipo);
            Response::success($ubicaciones, 'Búsqueda completada');
        } catch (Exception $e) {
            Response::error('Error en la búsqueda: ' . $e->getMessage());
        }
    }
    
    /**
     * Obtener ubicaciones para filtros
     */
    public function getParaFiltros() {
        try {
            $ubicaciones = $this->ubicacion->getParaFiltros();
            Response::success($ubicaciones, 'Ubicaciones para filtros obtenidas correctamente');
        } catch (Exception $e) {
            Response::error('Error al obtener ubicaciones para filtros: ' . $e->getMessage());
        }
    }

    /**
     * Obtener ubicaciones en formato plano para filtros
     */
    public function getParaFiltrosPlano() {
        try {
            $ubicaciones = $this->ubicacion->getParaFiltrosPlano();
            Response::success($ubicaciones, 'Ubicaciones para filtros obtenidas correctamente');
        } catch (Exception $e) {
            Response::error('Error al obtener ubicaciones para filtros: ' . $e->getMessage());
        }
    }
}
