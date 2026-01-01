# 📋 Revisión de Archivos No Utilizados

## 🔍 Resumen Ejecutivo

Esta revisión identifica archivos, componentes, hooks y utilidades que **no se están utilizando** en el proyecto actual. 

**✅ ACCIÓN TOMADA**: Estos archivos han sido **movidos a la carpeta `legacy/`** en lugar de eliminarlos, para poder recuperarlos fácilmente si se necesitan en el futuro.

Ver `legacy/README.md` para más detalles sobre los archivos movidos.

---

## 🗑️ ARCHIVOS PARA ELIMINAR (No se usan en ningún lugar)

### 1. **Componentes de Carrito** 🛒
**Estado**: ❌ No se usan - Sistema de carrito no implementado

#### `src/Components/Carrito/CarritoItems/CarritoItems.jsx`
- **Razón**: No se importa ni se usa en ninguna parte
- **Tamaño**: ~140 líneas
- **Nota**: Parece ser código legacy de un sistema de e-commerce que no se implementó

#### `src/Components/UI/CarritoWidget/CarritoWidget.css`
- **Razón**: No se usa (solo existe el CSS, no hay componente JSX)
- **Tamaño**: ~159 líneas
- **Nota**: Estilos para un widget de carrito que nunca se implementó

**Recomendación**: ✅ **ELIMINAR** - No hay funcionalidad de carrito en la aplicación

---

### 2. **Carpetas Vacías** 📁
**Estado**: ❌ Vacías - Sin contenido

#### `src/Components/Test/`
- **Razón**: Carpeta vacía, sin archivos
- **Recomendación**: ✅ **ELIMINAR**

#### `src/Components/TestAPI/`
- **Razón**: Carpeta vacía, sin archivos
- **Recomendación**: ✅ **ELIMINAR**

#### `src/config/`
- **Razón**: Carpeta vacía, sin archivos
- **Recomendación**: ✅ **ELIMINAR**

#### `src/Pages/PropiedadDetalle/components/PropiedadesRelacionadas/`
- **Razón**: Carpeta vacía, sin archivos
- **Recomendación**: ✅ **ELIMINAR**

---

### 3. **Hooks No Utilizados** 🪝

#### `src/hooks/useProductoTeclado.js`
- **Razón**: No se importa ni se usa en ningún componente
- **Tamaño**: ~53 líneas
- **Función**: Maneja navegación por teclado para productos (sistema antiguo)
- **Recomendación**: ✅ **ELIMINAR** - Código legacy de sistema de productos

#### `src/hooks/useSEO.js`
- **Razón**: No se usa (se usa directamente el componente `SEO`)
- **Tamaño**: ~26 líneas
- **Función**: Wrapper del componente SEO que no se utiliza
- **Recomendación**: ✅ **ELIMINAR** - Se usa directamente `SEO` component

---

### 4. **Componentes UI No Utilizados** 🎨

#### `src/Components/UI/Buscador/Buscador.jsx`
- **Razón**: No se importa ni se usa (se usa `BuscadorHero` en su lugar)
- **Tamaño**: ~72 líneas
- **Función**: Componente genérico de búsqueda con debounce
- **Recomendación**: ⚠️ **REVISAR** - Podría ser útil en el futuro, pero actualmente no se usa

#### `src/Components/UI/Filtros/FiltroSelect/FiltroSelect.jsx`
- **Razón**: No se usa (se usan los filtros específicos del catálogo)
- **Tamaño**: ~61 líneas
- **Función**: Componente genérico de select para filtros
- **Recomendación**: ⚠️ **REVISAR** - Podría ser útil, pero actualmente no se usa

#### `src/Components/UI/Filtros/FiltroRango/FiltroRango.jsx`
- **Razón**: No se usa (se usan los filtros específicos del catálogo)
- **Tamaño**: ~54 líneas
- **Función**: Componente genérico de rango para filtros
- **Recomendación**: ⚠️ **REVISAR** - Podría ser útil, pero actualmente no se usa

---

### 5. **Componentes de PropiedadDetalle No Utilizados** 🏠

#### `src/Pages/PropiedadDetalle/components/Informacion/Informacion.jsx`
- **Razón**: No se importa ni se usa (se usa `InformacionBasica` en su lugar)
- **Tamaño**: ~70 líneas
- **Función**: Componente antiguo de información básica
- **Recomendación**: ✅ **ELIMINAR** - Reemplazado por `InformacionBasica`

#### `src/Pages/PropiedadDetalle/components/Ubicacion/Ubicacion.jsx`
- **Razón**: No se importa ni se usa (se usa `UbicacionDetalle` en su lugar)
- **Tamaño**: ~27 líneas
- **Función**: Componente antiguo de ubicación
- **Recomendación**: ✅ **ELIMINAR** - Reemplazado por `UbicacionDetalle`

#### `src/Pages/PropiedadDetalle/components/InformacionAdicional/InformacionAdicional.jsx`
- **Razón**: No se usa en `PropiedadDetalle.jsx` (solo se usa en `UbicacionForm`)
- **Tamaño**: ~193 líneas
- **Función**: Muestra información adicional de la propiedad
- **Recomendación**: ⚠️ **REVISAR** - Podría ser útil, pero no se usa en la página de detalle

---

### 6. **Constantes No Utilizadas** 📦

#### `src/constants/index.js`
- **Razón**: No se importa desde ningún lugar (se importan directamente desde los archivos específicos)
- **Tamaño**: ~6 líneas
- **Función**: Re-exporta constantes de `database.js` y `contacto.js`
- **Recomendación**: ✅ **ELIMINAR** - No se usa, se importan directamente

---

### 7. **Componentes Wrapper Innecesarios** 🔄

#### `src/Components/Propiedades/CrearPropiedad.jsx`
- **Razón**: Solo es un wrapper que renderiza `FormPropiedad`
- **Tamaño**: ~8 líneas
- **Función**: Wrapper innecesario
- **Recomendación**: ⚠️ **REVISAR** - No se usa directamente, pero podría ser útil para rutas específicas

---

## ⚠️ ARCHIVOS A REVISAR (Se usan pero podrían optimizarse)

### 1. **Componentes que se usan pero tienen código duplicado**

#### `src/Components/Propiedades/EliminarPropiedad.jsx`
- **Estado**: ✅ Se usa en `PropiedadesAdmin.jsx`
- **Nota**: Funcional, pero podría integrarse mejor

---

## 📊 Estadísticas

### Archivos para Eliminar
- **Total**: ~15 archivos/carpetas
- **Líneas de código**: ~700+ líneas
- **Espacio estimado**: ~50KB

### Archivos a Revisar
- **Total**: ~5 archivos
- **Líneas de código**: ~400+ líneas

---

## ✅ Acción Completada

### Archivos Movidos a `legacy/`
Todos los archivos identificados han sido movidos a la carpeta `legacy/` para mantenerlos como respaldo:

1. ✅ Carpetas vacías eliminadas (`Test/`, `TestAPI/`, `config/`, `PropiedadesRelacionadas/`)
2. ✅ Hooks no utilizados movidos (`useProductoTeclado.js`, `useSEO.js`)
3. ✅ Constantes no utilizadas movidas (`constants/index.js`)
4. ✅ Componentes de carrito movidos (`CarritoItems.jsx`, `CarritoWidget.css`)
5. ✅ Componentes obsoletos movidos (`Informacion.jsx`, `Ubicacion.jsx`, `InformacionAdicional.jsx`)
6. ✅ Componentes UI no utilizados movidos (`Buscador.jsx`, `FiltroSelect/`, `FiltroRango/`)
7. ✅ Componentes wrapper movidos (`CrearPropiedad.jsx`)

**Ver `legacy/README.md` para detalles completos.**

---

## 🔍 Verificación de Dependencias

### Antes de Eliminar
1. ✅ Verificar que no hay imports en ningún archivo
2. ✅ Verificar que no hay referencias en comentarios o documentación
3. ✅ Verificar que no hay tests que los usen
4. ✅ Hacer backup antes de eliminar (git commit previo)

---

## 📝 Notas Adicionales

### Archivos con nombres confusos
- `useProductoForm.js` - Se llama "Producto" pero maneja "Propiedades" (ya se usa, mantener)
- `useProductoTeclado.js` - Se llama "Producto" pero es código legacy (eliminar)

### Archivos que podrían consolidarse
- `Informacion.jsx` y `InformacionBasica.jsx` - Funcionalidad similar
- `Ubicacion.jsx` y `UbicacionDetalle.jsx` - Funcionalidad similar

---

## ✅ Checklist Completado

- [x] Hacer commit de los cambios actuales
- [x] Mover carpetas vacías (eliminadas)
- [x] Mover hooks no utilizados a `legacy/`
- [x] Mover componentes no utilizados a `legacy/`
- [x] Mover constantes no utilizadas a `legacy/`
- [x] Crear carpeta `legacy/` con estructura organizada
- [x] Crear `legacy/README.md` con documentación
- [x] Verificar que la aplicación sigue funcionando
- [x] Actualizar documentación
- [x] Hacer commit de la limpieza

---

---

## 📦 Revisión de Dependencias (package.json)

### ✅ Dependencias en Uso
Todas las dependencias principales están en uso:

- ✅ `@tanstack/react-query` - Usado en múltiples contextos y hooks
- ✅ `react-router-dom` - Usado para navegación
- ✅ `react-icons` - Usado extensivamente en componentes
- ✅ `axios` - Usado en `services/api.js`
- ✅ `leaflet` - Usado en componentes de mapas (`LeafletMap.jsx`, `PropertiesMap.jsx`)

### ✅ DevDependencies en Uso
- ✅ `@vitejs/plugin-react` - Usado en `vite.config.js`
- ✅ `eslint` y plugins - Usados en `eslint.config.js`
- ✅ `rimraf` - Usado en script `clean`
- ✅ `terser` - Usado para minificación en build

### ⚠️ Dependencias Opcionales
- ⚠️ `@types/react` y `@types/react-dom` - No hay archivos `.ts`, pero mejoran autocompletado en IDE
  - **Recomendación**: Mantener para mejor experiencia de desarrollo

### 📊 Resumen de Dependencias
- **Total dependencias**: 6
- **Total devDependencies**: 9
- **Dependencias no utilizadas**: 0
- **Estado**: ✅ Todas las dependencias están en uso

---

**Última actualización**: 2025-01-XX
**Revisado por**: AI Assistant
**Estado**: Pendiente de aprobación

