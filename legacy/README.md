# 📦 Carpeta Legacy - Archivos No Utilizados

Esta carpeta contiene archivos que **no se están utilizando actualmente** en el proyecto, pero que se han movido aquí en lugar de eliminarlos para poder recuperarlos fácilmente si se necesitan en el futuro.

## 📋 Contenido

### 🗂️ Estructura

```
legacy/
├── api/                       # Sistemas completos de API no utilizados
│   ├── endpoints/            # Endpoints de productos, stock, talles, categorías
│   ├── controllers/          # Controllers de sistemas no utilizados
│   ├── models/               # Models de sistemas no utilizados
│   └── database/             # Scripts SQL de tablas no utilizadas
├── Components/                # Componentes React no utilizados
│   ├── Carrito/              # Componentes de carrito (sistema no implementado)
│   ├── UI/
│   │   ├── Buscador/         # Componente genérico de búsqueda (no usado)
│   │   ├── CarritoWidget/    # Widget de carrito (no usado)
│   │   └── Filtros/          # Componentes genéricos de filtros (no usados)
│   └── Propiedades/          # Componentes wrapper innecesarios
├── hooks/                     # Hooks no utilizados
├── Pages/
│   └── PropiedadDetalle/
│       └── components/       # Componentes obsoletos reemplazados
├── constants/                 # Constantes no utilizadas
└── raiz/                      # Archivos de la raíz del proyecto no utilizados
```

## 📝 Archivos Movidos

### Sistemas de API (Ver `legacy/api/README.md` para detalles)
- Sistema completo de productos (e-commerce)
- Sistema completo de stock
- Sistema completo de talles
- Sistema completo de categorías
- Endpoints duplicados

### Archivos de la Raíz (Ver `legacy/raiz/README.md` para detalles)
- Archivos de prueba PHP/JSON
- Scripts de migración SQL
- Scripts de generación SQL

### 1. Componentes de Carrito
- `Components/Carrito/CarritoItems/CarritoItems.jsx` - Componente de items del carrito
- `Components/Carrito/CarritoItems/CarritoItems.css` - Estilos del carrito
- `Components/UI/CarritoWidget/CarritoWidget.css` - Estilos del widget de carrito

**Razón**: Sistema de carrito no implementado en la aplicación actual.

---

### 2. Hooks No Utilizados
- `hooks/useProductoTeclado.js` - Hook para navegación por teclado (código legacy)
- `hooks/useSEO.js` - Wrapper del componente SEO (no se usa)

**Razón**: No se importan ni se usan en ningún componente.

---

### 3. Componentes UI No Utilizados
- `Components/UI/Buscador/Buscador.jsx` - Componente genérico de búsqueda
- `Components/UI/Buscador/Buscador.css` - Estilos del buscador
- `Components/UI/Filtros/FiltroSelect/` - Componente genérico de select para filtros
- `Components/UI/Filtros/FiltroRango/` - Componente genérico de rango para filtros

**Razón**: No se usan (se usan componentes específicos del catálogo en su lugar).

---

### 4. Componentes de PropiedadDetalle Obsoletos
- `Pages/PropiedadDetalle/components/Informacion/Informacion.jsx` - Reemplazado por `InformacionBasica`
- `Pages/PropiedadDetalle/components/Informacion/Informacion.css`
- `Pages/PropiedadDetalle/components/Ubicacion/Ubicacion.jsx` - Reemplazado por `UbicacionDetalle`
- `Pages/PropiedadDetalle/components/Ubicacion/Ubicacion.css`
- `Pages/PropiedadDetalle/components/InformacionAdicional/InformacionAdicional.jsx` - No se usa en la página de detalle
- `Pages/PropiedadDetalle/components/InformacionAdicional/InformacionAdicional.css`

**Razón**: Componentes antiguos que fueron reemplazados por versiones mejoradas o que no se usan.

---

### 5. Constantes No Utilizadas
- `constants/index.js` - Re-export de constantes (no se importa desde ningún lugar)

**Razón**: Se importan directamente desde los archivos específicos.

---

### 6. Componentes Wrapper Innecesarios
- `Components/Propiedades/CrearPropiedad.jsx` - Wrapper innecesario de `FormPropiedad`

**Razón**: Solo es un wrapper que renderiza `FormPropiedad`, no se usa directamente.

---

## 🔄 Cómo Recuperar Archivos

Si necesitas recuperar algún archivo de esta carpeta:

1. **Copiar el archivo de vuelta**:
   ```bash
   # Ejemplo: Recuperar CarritoItems
   cp legacy/Components/Carrito/CarritoItems.jsx src/Components/Carrito/CarritoItems/
   ```

2. **Actualizar imports** si es necesario

3. **Verificar que no haya conflictos** con archivos actuales

4. **Actualizar este README** si el archivo vuelve a usarse

---

## ⚠️ Advertencias

- **No modificar archivos en esta carpeta** a menos que vayas a recuperarlos
- **No importar directamente desde legacy** en el código activo
- **Mantener esta carpeta fuera del build** (ya está en .gitignore si corresponde)

---

## 📅 Fecha de Movimiento

**Fecha**: 2025-01-28
**Razón**: Limpieza de código no utilizado
**Mantenido para**: Posible uso futuro o referencia

---

## 🗑️ Eliminación Permanente

Si después de un tiempo (recomendado: 6-12 meses) estos archivos siguen sin usarse, se pueden eliminar permanentemente:

```bash
# Eliminar toda la carpeta legacy
rm -rf legacy/
```

**Nota**: Asegúrate de hacer un backup antes de eliminar permanentemente.

---

## 📊 Estadísticas

- **Total de archivos movidos**: ~57 archivos
- **Sistemas completos movidos**: 4 (productos, stock, talles, categorías)
- **Componentes React movidos**: ~19 archivos
- **Archivos de API movidos**: ~21 archivos
- **Archivos de raíz movidos**: 4 archivos

---

**Última actualización**: 2025-01-28

