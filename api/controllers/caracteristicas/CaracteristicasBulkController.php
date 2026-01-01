<?php
require_once __DIR__ . '/../base/BaseController.php';

class CaracteristicasBulkController extends BaseController {

    /**
     * Agregar características faltantes (método específico para este sistema)
     */
    public function agregarFaltantes() {
        try {
            return $this->executeTransaction(function() {
                // Array de características a agregar
                $nuevasCaracteristicas = [
                    // Superficies Detalladas
                    ['nombre' => 'Sup cubierta', 'tipo' => 'numero', 'unidad' => 'm²', 'descripcion' => 'Superficie cubierta de la propiedad', 'orden' => 17],
                    ['nombre' => 'Sup semicubierta', 'tipo' => 'numero', 'unidad' => 'm²', 'descripcion' => 'Superficie semicubierta de la propiedad', 'orden' => 18],
                    ['nombre' => 'Sup Terreno', 'tipo' => 'numero', 'unidad' => 'm²', 'descripcion' => 'Superficie total del terreno', 'orden' => 19],
                    
                    // Ambientes Específicos
                    ['nombre' => 'Cocina', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee cocina', 'orden' => 20],
                    ['nombre' => 'Comedor', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee comedor', 'orden' => 21],
                    
                    // Estacionamiento
                    ['nombre' => 'Cochera', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee cochera o garage', 'orden' => 22],
                    
                    // Construcción
                    ['nombre' => 'Plantas', 'tipo' => 'numero', 'unidad' => '', 'descripcion' => 'Cantidad de plantas o pisos', 'orden' => 23],
                    
                    // Servicios
                    ['nombre' => 'Gas Natural', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee gas natural', 'orden' => 24],
                    ['nombre' => 'Agua Caliente', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee agua caliente', 'orden' => 25],
                    ['nombre' => 'Calefacción', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee calefacción', 'orden' => 26],
                    ['nombre' => 'Aire Acondicionado', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee aire acondicionado', 'orden' => 27],
                    
                    // Seguridad
                    ['nombre' => 'Alarma', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee sistema de alarma', 'orden' => 28],
                    ['nombre' => 'Portero', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee portero o conserje', 'orden' => 29],
                    
                    // Exterior
                    ['nombre' => 'Balcón', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee balcón', 'orden' => 30],
                    ['nombre' => 'Terraza', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee terraza', 'orden' => 31],
                    ['nombre' => 'Jardín', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee jardín', 'orden' => 32],
                    ['nombre' => 'Pileta', 'tipo' => 'booleano', 'unidad' => '', 'descripcion' => 'Posee pileta', 'orden' => 33],
                    
                    // Orientación
                    ['nombre' => 'Orientación', 'tipo' => 'texto', 'unidad' => '', 'descripcion' => 'Orientación de la propiedad', 'orden' => 34],
                    
                    // Antigüedad
                    ['nombre' => 'Antigüedad', 'tipo' => 'numero', 'unidad' => 'años', 'descripcion' => 'Antigüedad de la construcción', 'orden' => 35],
                    
                    // Estado
                    ['nombre' => 'Estado Construcción', 'tipo' => 'texto', 'unidad' => '', 'descripcion' => 'Estado de la construcción', 'orden' => 36]
                ];

                $agregadas = 0;
                $sql = "INSERT INTO caracteristicas (nombre, tipo, unidad, descripcion, orden, activo) VALUES (?, ?, ?, ?, ?, 1)";

                foreach ($nuevasCaracteristicas as $caracteristica) {
                    // Verificar si ya existe
                    $checkSql = "SELECT id FROM caracteristicas WHERE nombre = ?";
                    $checkStmt = $this->db->prepare($checkSql);
                    $checkStmt->execute([$caracteristica['nombre']]);
                    
                    if (!$checkStmt->fetch()) {
                        $stmt = $this->db->prepare($sql);
                        $stmt->execute([
                            $caracteristica['nombre'],
                            $caracteristica['tipo'],
                            $caracteristica['unidad'],
                            $caracteristica['descripcion'],
                            $caracteristica['orden']
                        ]);
                        $agregadas++;
                    }
                }

                return $this->successResponse(
                    ['agregadas' => $agregadas], 
                    "Se agregaron {$agregadas} características nuevas"
                );
            });

        } catch (Exception $e) {
            return $this->handleError($e, 'CaracteristicasBulkController::agregarFaltantes');
        }
    }

    /**
     * Importar características desde un array
     */
    public function importarCaracteristicas($caracteristicas) {
        try {
            return $this->executeTransaction(function() use ($caracteristicas) {
                $agregadas = 0;
                $actualizadas = 0;
                $errores = [];

                $sql = "INSERT INTO caracteristicas (nombre, tipo, unidad, descripcion, orden, activo) VALUES (?, ?, ?, ?, ?, ?)";
                $updateSql = "UPDATE caracteristicas SET tipo = ?, unidad = ?, descripcion = ?, orden = ?, activo = ? WHERE nombre = ?";

                foreach ($caracteristicas as $index => $caracteristica) {
                    try {
                        // Verificar si ya existe
                        $checkSql = "SELECT id FROM caracteristicas WHERE nombre = ?";
                        $checkStmt = $this->db->prepare($checkSql);
                        $checkStmt->execute([$caracteristica['nombre']]);
                        
                        if ($checkStmt->fetch()) {
                            // Actualizar existente
                            $stmt = $this->db->prepare($updateSql);
                            $stmt->execute([
                                $caracteristica['tipo'],
                                $caracteristica['unidad'] ?? '',
                                $caracteristica['descripcion'] ?? null,
                                $caracteristica['orden'] ?? 0,
                                $caracteristica['activo'] ?? 1,
                                $caracteristica['nombre']
                            ]);
                            $actualizadas++;
                        } else {
                            // Insertar nueva
                            $stmt = $this->db->prepare($sql);
                            $stmt->execute([
                                $caracteristica['nombre'],
                                $caracteristica['tipo'],
                                $caracteristica['unidad'] ?? '',
                                $caracteristica['descripcion'] ?? null,
                                $caracteristica['orden'] ?? 0,
                                $caracteristica['activo'] ?? 1
                            ]);
                            $agregadas++;
                        }
                    } catch (Exception $e) {
                        $errores[] = "Error en característica {$index}: " . $e->getMessage();
                    }
                }

                return $this->successResponse([
                    'agregadas' => $agregadas,
                    'actualizadas' => $actualizadas,
                    'errores' => $errores
                ], "Importación completada: {$agregadas} agregadas, {$actualizadas} actualizadas");

            });

        } catch (Exception $e) {
            return $this->handleError($e, 'CaracteristicasBulkController::importarCaracteristicas');
        }
    }

    /**
     * Exportar características a un formato específico
     */
    public function exportarCaracteristicas($formato = 'array') {
        try {
            $sql = "SELECT * FROM caracteristicas ORDER BY orden ASC, nombre ASC";
            $stmt = $this->db->prepare($sql);
            $stmt->execute();
            $caracteristicas = $stmt->fetchAll(PDO::FETCH_ASSOC);

            switch ($formato) {
                case 'json':
                    return $this->successResponse($caracteristicas, 'Características exportadas en formato JSON');
                
                case 'csv':
                    $csv = $this->arrayToCsv($caracteristicas);
                    return $this->successResponse(['csv' => $csv], 'Características exportadas en formato CSV');
                
                default:
                    return $this->successResponse($caracteristicas, 'Características exportadas');
            }

        } catch (Exception $e) {
            return $this->handleError($e, 'CaracteristicasBulkController::exportarCaracteristicas');
        }
    }

    /**
     * Convertir array a CSV
     */
    private function arrayToCsv($data) {
        if (empty($data)) {
            return '';
        }

        $csv = '';
        $headers = array_keys($data[0]);
        $csv .= implode(',', $headers) . "\n";

        foreach ($data as $row) {
            $csv .= implode(',', array_map(function($value) {
                return '"' . str_replace('"', '""', $value) . '"';
            }, $row)) . "\n";
        }

        return $csv;
    }
}
