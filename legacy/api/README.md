# 📦 API Legacy - Sistemas No Utilizados

Esta carpeta contiene sistemas completos de la API que **no se están utilizando** actualmente en el proyecto, pero que se han movido aquí en lugar de eliminarlos para poder recuperarlos fácilmente si se necesitan en el futuro.

## 📋 Contenido

### 🗂️ Estructura

```
legacy/api/
├── endpoints/
│   ├── productos/          # Sistema completo de productos (e-commerce)
│   ├── stock/              # Sistema completo de gestión de stock
│   ├── talles/             # Sistema completo de talles
│   ├── categorias/         # Sistema completo de categorías
│   └── propiedades_delete.php  # Endpoint duplicado (se usa eliminar.php)
├── controllers/
│   ├── productos/          # Controllers de productos
│   ├── StockController.php
│   ├── TalleController.php
│   └── CategoriaController.php
├── models/
│   ├── Producto.php
│   ├── ProductoTalle.php
│   ├── Stock.php
│   ├── Talle.php
│   ├── TipoTalle.php
│   └── Categoria.php
└── database/
    ├── 05_stock_tables.sql
    └── talles_tables.sql
```

## 📝 Sistemas Movidos

### 1. Sistema de Productos (E-commerce)
**Razón**: Sistema completo de e-commerce que no se implementó. El proyecto se enfoca en propiedades inmobiliarias.

**Archivos**:
- 5 endpoints PHP
- 2 controllers
- 2 models

**Nota**: Este sistema incluye gestión de productos, imágenes, y relaciones con talles y stock.

---

### 2. Sistema de Stock
**Razón**: Sistema de gestión de inventario para productos. No se usa porque no hay productos.

**Archivos**:
- 4 endpoints PHP
- 1 controller
- 1 model
- 1 script SQL de tablas

**Funcionalidades**: Actualización de stock, historial de movimientos, listado de stock.

---

### 3. Sistema de Talles
**Razón**: Sistema de gestión de talles para productos (ropa, calzado, etc.). No se usa porque no hay productos.

**Archivos**:
- 6 endpoints PHP
- 1 controller
- 2 models
- 1 script SQL de tablas

**Funcionalidades**: CRUD de talles, tipos de talles, relación con productos.

---

### 4. Sistema de Categorías
**Razón**: Sistema de categorización de productos. No se usa porque no hay productos.

**Archivos**:
- 4 endpoints PHP
- 1 controller
- 1 model

**Funcionalidades**: CRUD de categorías para productos.

---

### 5. Endpoint Duplicado
**Archivo**: `propiedades_delete.php`

**Razón**: Endpoint duplicado. Se usa `eliminar.php` en su lugar.

---

## 🔄 Cómo Recuperar Archivos

Si necesitas recuperar algún sistema de esta carpeta:

1. **Copiar el sistema completo de vuelta**:
   ```bash
   # Ejemplo: Recuperar sistema de productos
   cp -r legacy/api/endpoints/productos api/endpoints/
   cp -r legacy/api/controllers/productos api/controllers/
   cp legacy/api/models/Producto.php api/models/
   cp legacy/api/models/ProductoTalle.php api/models/
   ```

2. **Actualizar rutas y referencias** si es necesario

3. **Verificar que no haya conflictos** con archivos actuales

4. **Actualizar este README** si el sistema vuelve a usarse

---

## ⚠️ Advertencias

- **No modificar archivos en esta carpeta** a menos que vayas a recuperarlos
- **No importar directamente desde legacy** en el código activo
- **Mantener esta carpeta fuera del build** (ya está en .gitignore si corresponde)

---

## 📅 Fecha de Movimiento

**Fecha**: 2025-01-XX
**Razón**: Limpieza de sistemas no utilizados (e-commerce legacy)
**Mantenido para**: Posible uso futuro o referencia

---

## 🗑️ Eliminación Permanente

Si después de un tiempo (recomendado: 6-12 meses) estos sistemas siguen sin usarse, se pueden eliminar permanentemente:

```bash
# Eliminar toda la carpeta legacy/api
rm -rf legacy/api/
```

**Nota**: Asegúrate de hacer un backup antes de eliminar permanentemente.

---

**Última actualización**: 2025-01-XX

