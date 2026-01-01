# Sistema de Filtros - Documentación

## 📋 Resumen

El sistema de filtros ha sido reorganizado para ser más escalable, mantenible y reutilizable. Se eliminaron componentes duplicados y se creó una estructura modular.

## 🏗️ Estructura Actual

```
src/
├── Components/
│   ├── Catalogo/
│   │   └── Filtros/
│   │       ├── FiltrosPropiedades.jsx     # ✅ Componente principal en uso
│   │       └── FiltrosPropiedades.css
│   └── UI/
│       └── Filtros/                       # 🆕 Componentes reutilizables
│           ├── FiltroSelect/
│           │   ├── FiltroSelect.jsx       # Select genérico reutilizable
│           │   └── FiltroSelect.css
│           └── FiltroRango/
│               ├── FiltroRango.jsx        # Rango genérico reutilizable
│               └── FiltroRango.css
├── hooks/
│   └── useUbicaciones.js                  # 🆕 Hook para ubicaciones
└── Sections/
    └── Hero/
        └── BuscadorHero/
            └── BuscadorHero.jsx           # ✅ Buscador del hero
```

## 🗑️ Componentes Eliminados

### ❌ `FiltrosAvanzados.jsx`
- **Razón**: Duplicado de `FiltrosPropiedades.jsx`
- **Problema**: No se usaba en ningún lugar
- **Funcionalidad**: Similar pero con constantes de BD

### ❌ `FiltroUbicacion.jsx`
- **Razón**: Funcionalidad duplicada y menos eficiente
- **Problema**: No se usaba, selects separados menos UX
- **Funcionalidad**: Filtro específico solo de ubicación

## ✅ Componentes Activos

### 1. `FiltrosPropiedades.jsx` - Principal
- **Ubicación**: `src/Components/Catalogo/Filtros/FiltrosPropiedades.jsx`
- **Uso**: Catálogo de propiedades (modal de filtros)
- **Características**:
  - ✅ Filtros completos (ubicación, tipo, operación, precio, metros, etc.)
  - ✅ Carga automática de ubicaciones
  - ✅ Select jerárquico para ubicaciones
  - ✅ Modal responsive
  - ✅ Integración completa con el sistema

### 2. `BuscadorHero.jsx` - Hero
- **Ubicación**: `src/Components/Sections/Hero/BuscadorHero/BuscadorHero.jsx`
- **Uso**: Buscador principal en la página de inicio
- **Características**:
  - ✅ Filtros básicos (ubicación, tipo, operación)
  - ✅ Navegación directa al catálogo
  - ✅ Integración con parámetros de URL

## 🆕 Componentes Reutilizables

### 1. `FiltroSelect.jsx`
- **Propósito**: Select genérico para filtros
- **Características**:
  - ✅ Iconos automáticos basados en label
  - ✅ Estados de loading y disabled
  - ✅ Estilos consistentes
  - ✅ Opciones personalizables

```jsx
<FiltroSelect
    label="Ubicación"
    value={ubicacionId}
    onChange={(e) => setUbicacionId(e.target.value)}
    options={opcionesUbicacion}
    placeholder="Todas las ubicaciones"
    loading={loadingUbicaciones}
/>
```

### 2. `FiltroRango.jsx`
- **Propósito**: Rango de valores (precios, metros, etc.)
- **Características**:
  - ✅ Inputs mínimo y máximo
  - ✅ Iconos automáticos
  - ✅ Responsive design

```jsx
<FiltroRango
    label="Rango de Precios"
    minValue={precioMin}
    maxValue={precioMax}
    onMinChange={(e) => setPrecioMin(e.target.value)}
    onMaxChange={(e) => setPrecioMax(e.target.value)}
    minPlaceholder="Mínimo"
    maxPlaceholder="Máximo"
/>
```

## 🆕 Hook Personalizado

### `useUbicaciones.js`
- **Propósito**: Manejo centralizado de ubicaciones
- **Características**:
  - ✅ Carga automática de ubicaciones
  - ✅ Formateo de opciones para selects
  - ✅ Funciones helper para búsquedas
  - ✅ Estados de loading y error

```jsx
const { 
    ubicaciones, 
    loading, 
    error, 
    getOpcionesUbicacion, 
    getNombreUbicacion 
} = useUbicaciones();
```

## 🎯 Beneficios de la Nueva Estructura

### ✅ Escalabilidad
- Componentes modulares y reutilizables
- Fácil agregar nuevos tipos de filtros
- Hook centralizado para ubicaciones

### ✅ Mantenibilidad
- Un solo lugar para lógica de ubicaciones
- Estilos consistentes y centralizados
- Código más limpio y organizado

### ✅ Reutilización
- `FiltroSelect` y `FiltroRango` se pueden usar en cualquier lugar
- Hook `useUbicaciones` disponible globalmente
- Estilos compartidos entre componentes

### ✅ Performance
- Eliminación de código duplicado
- Carga única de ubicaciones
- Componentes optimizados

## 🚀 Cómo Usar

### Para Agregar un Nuevo Filtro

1. **Usar componentes existentes**:
```jsx
import FiltroSelect from '../UI/Filtros/FiltroSelect/FiltroSelect';

<FiltroSelect
    label="Nuevo Filtro"
    value={valor}
    onChange={handleChange}
    options={opciones}
/>
```

2. **Usar el hook de ubicaciones**:
```jsx
import { useUbicaciones } from '../../hooks/useUbicaciones';

const { getOpcionesUbicacion } = useUbicaciones();
```

### Para Crear un Nuevo Tipo de Filtro

1. Crear componente en `src/Components/UI/Filtros/`
2. Seguir el patrón de `FiltroSelect` o `FiltroRango`
3. Documentar en este README

## 📝 Notas de Desarrollo

- Todos los filtros usan el mismo sistema de estilos
- Las ubicaciones se cargan una sola vez y se reutilizan
- Los componentes son completamente responsive
- Se mantiene compatibilidad con el sistema existente

