# 📦 Archivos Legacy - Raíz del Proyecto

Esta carpeta contiene archivos de la **raíz del proyecto** que **no se están utilizando** actualmente, pero que se han movido aquí en lugar de eliminarlos para poder recuperarlos fácilmente si se necesitan en el futuro.

## 📝 Archivos Movidos

### 1. `test.php`
- **Razón**: Archivo de prueba PHP simple que muestra `phpinfo()`
- **Uso**: Solo útil para debugging inicial
- **Recomendación**: Eliminar si no se necesita

### 2. `test_propiedad_completa_final.json`
- **Razón**: Archivo JSON de prueba con datos de propiedad de ejemplo
- **Uso**: Datos de prueba para desarrollo
- **Recomendación**: Útil para tests, mantener si se planea usar

### 3. `generar_sql_final.php`
- **Razón**: Script PHP para generar SQL final eliminando tablas no usadas
- **Uso**: Script de migración/limpieza
- **Recomendación**: Útil para migraciones, mantener si se planea usar

### 4. `eliminar_antiguedad.sql`
- **Razón**: Script SQL específico para eliminar característica 'Antigüedad'
- **Uso**: Migración ya ejecutada
- **Recomendación**: Eliminar si la migración ya se aplicó

---

## 🔄 Cómo Recuperar Archivos

Si necesitas recuperar algún archivo:

1. **Copiar el archivo de vuelta**:
   ```bash
   # Ejemplo: Recuperar test.php
   cp legacy/raiz/test.php ./
   ```

2. **Verificar que no haya conflictos** con archivos actuales

---

## ⚠️ Advertencias

- **No modificar archivos en esta carpeta** a menos que vayas a recuperarlos
- **No ejecutar scripts directamente desde legacy** sin revisar primero

---

## 📅 Fecha de Movimiento

**Fecha**: 2025-01-XX
**Razón**: Limpieza de archivos de prueba y scripts de migración
**Mantenido para**: Posible uso futuro o referencia

---

**Última actualización**: 2025-01-XX

