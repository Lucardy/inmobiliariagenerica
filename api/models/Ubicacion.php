<?php

class Ubicacion {
    private $db;
    
    public function __construct($db) {
        $this->db = $db;
    }
    
    /**
     * Obtener todas las ubicaciones
     */
    public function getAll($activas = true) {
        $sql = "SELECT * FROM ubicaciones";
        if ($activas) {
            $sql .= " WHERE activa = 1";
        }
        $sql .= " ORDER BY tipo, orden, nombre";
        
        $stmt = $this->db->prepare($sql);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    
    /**
     * Obtener ubicaciones por tipo
     */
    public function getByTipo($tipo, $activas = true) {
        $sql = "SELECT * FROM ubicaciones WHERE tipo = :tipo";
        if ($activas) {
            $sql .= " AND activa = 1";
        }
        $sql .= " ORDER BY orden, nombre";
        
        $stmt = $this->db->prepare($sql);
        $stmt->bindParam(':tipo', $tipo);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    
    /**
     * Obtener ubicaciones hijas de una ubicación padre
     */
    public function getHijas($parentId, $activas = true) {
        $sql = "SELECT * FROM ubicaciones WHERE parent_id = :parent_id";
        if ($activas) {
            $sql .= " AND activa = 1";
        }
        $sql .= " ORDER BY orden, nombre";
        
        $stmt = $this->db->prepare($sql);
        $stmt->bindParam(':parent_id', $parentId);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    
    /**
     * Obtener ubicación por ID
     */
    public function getById($id) {
        $sql = "SELECT * FROM ubicaciones WHERE id = :id";
        $stmt = $this->db->prepare($sql);
        $stmt->bindParam(':id', $id);
        $stmt->execute();
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
    
    /**
     * Obtener jerarquía completa de una ubicación
     */
    public function getJerarquia($id) {
        $jerarquia = [];
        $ubicacion = $this->getById($id);
        
        if (!$ubicacion) {
            return null;
        }
        
        $jerarquia[] = $ubicacion;
        
        // Obtener padres recursivamente
        while ($ubicacion['parent_id']) {
            $ubicacion = $this->getById($ubicacion['parent_id']);
            if ($ubicacion) {
                array_unshift($jerarquia, $ubicacion);
            } else {
                break;
            }
        }
        
        return $jerarquia;
    }
    
    /**
     * Obtener ubicaciones en formato árbol para selects
     */
    public function getArbol() {
        $provincias = $this->getByTipo('provincia');
        $arbol = [];
        
        foreach ($provincias as $provincia) {
            $ciudades = $this->getHijas($provincia['id']);
            $provincia['ciudades'] = [];
            
            foreach ($ciudades as $ciudad) {
                $barrios = $this->getHijas($ciudad['id']);
                $ciudad['barrios'] = $barrios;
                $provincia['ciudades'][] = $ciudad;
            }
            
            $arbol[] = $provincia;
        }
        
        return $arbol;
    }
    
    /**
     * Crear nueva ubicación
     */
    public function crear($datos) {
        $sql = "INSERT INTO ubicaciones (nombre, tipo, parent_id, codigo_postal, latitud, longitud, descripcion, orden) 
                VALUES (:nombre, :tipo, :parent_id, :codigo_postal, :latitud, :longitud, :descripcion, :orden)";
        
        $stmt = $this->db->prepare($sql);
        $stmt->bindParam(':nombre', $datos['nombre']);
        $stmt->bindParam(':tipo', $datos['tipo']);
        $stmt->bindParam(':parent_id', $datos['parent_id']);
        $stmt->bindParam(':codigo_postal', $datos['codigo_postal']);
        $stmt->bindParam(':latitud', $datos['latitud']);
        $stmt->bindParam(':longitud', $datos['longitud']);
        $stmt->bindParam(':descripcion', $datos['descripcion']);
        $stmt->bindParam(':orden', $datos['orden']);
        
        return $stmt->execute();
    }
    
    /**
     * Actualizar ubicación
     */
    public function actualizar($id, $datos) {
        $sql = "UPDATE ubicaciones SET 
                nombre = :nombre, 
                tipo = :tipo, 
                parent_id = :parent_id, 
                codigo_postal = :codigo_postal, 
                latitud = :latitud, 
                longitud = :longitud, 
                descripcion = :descripcion, 
                orden = :orden,
                activa = :activa
                WHERE id = :id";
        
        $stmt = $this->db->prepare($sql);
        $stmt->bindParam(':id', $id);
        $stmt->bindParam(':nombre', $datos['nombre']);
        $stmt->bindParam(':tipo', $datos['tipo']);
        $stmt->bindParam(':parent_id', $datos['parent_id']);
        $stmt->bindParam(':codigo_postal', $datos['codigo_postal']);
        $stmt->bindParam(':latitud', $datos['latitud']);
        $stmt->bindParam(':longitud', $datos['longitud']);
        $stmt->bindParam(':descripcion', $datos['descripcion']);
        $stmt->bindParam(':orden', $datos['orden']);
        $stmt->bindParam(':activa', $datos['activa']);
        
        return $stmt->execute();
    }
    
    /**
     * Eliminar ubicación (soft delete)
     */
    public function eliminar($id) {
        $sql = "UPDATE ubicaciones SET activa = 0 WHERE id = :id";
        $stmt = $this->db->prepare($sql);
        $stmt->bindParam(':id', $id);
        return $stmt->execute();
    }
    
    /**
     * Buscar ubicaciones por nombre
     */
    public function buscar($termino, $tipo = null) {
        $sql = "SELECT * FROM ubicaciones WHERE nombre LIKE :termino AND activa = 1";
        if ($tipo) {
            $sql .= " AND tipo = :tipo";
        }
        $sql .= " ORDER BY tipo, nombre";
        
        $stmt = $this->db->prepare($sql);
        $termino = "%$termino%";
        $stmt->bindParam(':termino', $termino);
        if ($tipo) {
            $stmt->bindParam(':tipo', $tipo);
        }
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    
    /**
     * Obtener ubicaciones para filtros de búsqueda
     */
    public function getParaFiltros() {
        $sql = "SELECT 
                    u.id,
                    u.nombre,
                    u.tipo,
                    u.parent_id,
                    p.nombre as padre_nombre
                FROM ubicaciones u
                LEFT JOIN ubicaciones p ON u.parent_id = p.id
                WHERE u.activa = 1
                ORDER BY u.tipo, u.orden, u.nombre";
        
        $stmt = $this->db->prepare($sql);
        $stmt->execute();
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    /**
     * Obtener ubicaciones en formato plano para filtros
     * Organiza las ubicaciones jerárquicamente: Provincia > Ciudad > Barrio
     * Mantiene el orden original de la base de datos
     */
    public function getParaFiltrosPlano() {
        // Obtener todas las ubicaciones activas (ya ordenadas por tipo, orden, nombre)
        $ubicaciones = $this->getAll(true);
        
        $resultado = [];
        
        // Crear arrays indexados por ID para búsqueda rápida
        $ubicacionesPorId = [];
        foreach ($ubicaciones as $ubicacion) {
            $ubicacionesPorId[$ubicacion['id']] = $ubicacion;
        }
        
        // Agrupar por tipo manteniendo el orden original
        $provincias = [];
        $ciudades = [];
        $barrios = [];
        
        foreach ($ubicaciones as $ubicacion) {
            switch ($ubicacion['tipo']) {
                case 'provincia':
                    $provincias[] = $ubicacion;
                    break;
                case 'ciudad':
                    $ciudades[] = $ubicacion;
                    break;
                case 'barrio':
                    $barrios[] = $ubicacion;
                    break;
            }
        }
        
        // Construir resultado en orden jerárquico
        foreach ($provincias as $provincia) {
            // Agregar provincia
            $resultado[] = [
                'id' => $provincia['id'],
                'nombre' => $provincia['nombre'],
                'tipo' => 'provincia',
                'nivel' => 0,
                'esProvincia' => true
            ];
            
            // Buscar ciudades de esta provincia (manteniendo orden)
            $ciudadesProvincia = array_filter($ciudades, function($c) use ($provincia) {
                return $c['parent_id'] == $provincia['id'];
            });
            
            foreach ($ciudadesProvincia as $ciudad) {
                // Agregar ciudad
                $resultado[] = [
                    'id' => $ciudad['id'],
                    'nombre' => $ciudad['nombre'],
                    'tipo' => 'ciudad',
                    'nivel' => 1,
                    'esProvincia' => false
                ];
                
                // Buscar barrios de esta ciudad (manteniendo orden)
                $barriosCiudad = array_filter($barrios, function($b) use ($ciudad) {
                    return $b['parent_id'] == $ciudad['id'];
                });
                
                foreach ($barriosCiudad as $barrio) {
                    // Agregar barrio
                    $resultado[] = [
                        'id' => $barrio['id'],
                        'nombre' => $barrio['nombre'],
                        'tipo' => 'barrio',
                        'nivel' => 2,
                        'esProvincia' => false
                    ];
                }
            }
        }
        
        return $resultado;
    }
}
