# PropiedadDetalle - Componente Modular

Este directorio contiene el componente `PropiedadDetalle` refactorizado en una estructura modular para mejorar la mantenibilidad y organización del código.

## Estructura de Archivos

```
PropiedadDetalle/
├── PropiedadDetalle.jsx          # Componente principal
├── PropiedadDetalle.css          # Estilos generales de la página
├── README.md                     # Esta documentación
├── utils/
│   └── propiedadUtils.js         # Funciones auxiliares para formatear datos
└── components/                   # Componentes modulares
    ├── Galeria/
    │   ├── Galeria.jsx
    │   └── Galeria.css
    ├── Informacion/
    │   ├── Informacion.jsx
    │   └── Informacion.css
    ├── Caracteristicas/
    │   ├── Caracteristicas.jsx
    │   └── Caracteristicas.css
    ├── Precios/
    │   ├── Precios.jsx
    │   └── Precios.css
    ├── Acciones/
    │   ├── Acciones.jsx
    │   └── Acciones.css
    ├── Ubicacion/
    │   ├── Ubicacion.jsx
    │   └── Ubicacion.css
    ├── ModalImagen/
    │   ├── ModalImagen.jsx
    │   └── ModalImagen.css
    └── InformacionAdicional/
        ├── InformacionAdicional.jsx
        └── InformacionAdicional.css
```

## Componentes

### 1. Galeria
- **Responsabilidad**: Maneja la visualización de imágenes de la propiedad
- **Funcionalidades**: 
  - Imagen principal con controles de navegación
  - Cuadrícula de imágenes pequeñas
  - Indicadores y contador de imágenes
  - Botón para expandir imagen

### 2. Informacion
- **Responsabilidad**: Muestra la información básica de la propiedad
- **Funcionalidades**:
  - Título y código de propiedad
  - Badges de tipo, estado y destacada
  - Información de ubicación

### 3. Caracteristicas
- **Responsabilidad**: Muestra las características principales y adicionales
- **Funcionalidades**:
  - Características principales (habitaciones, baños, m², ambientes)
  - Descripción de la propiedad
  - Características detalladas agrupadas por categorías

### 4. Precios
- **Responsabilidad**: Muestra la información de precios
- **Funcionalidades**:
  - Precio principal
  - Precio de oferta (si existe)
  - Expensas
  - Tipo de operación

### 5. Acciones
- **Responsabilidad**: Botones de contacto y acciones
- **Funcionalidades**:
  - Botón de llamada
  - Botón de WhatsApp
  - Botón de email

### 6. Ubicacion
- **Responsabilidad**: Información de ubicación y mapa
- **Funcionalidades**:
  - Dirección completa
  - Botón para ver en Google Maps
  - Embed del mapa

### 7. ModalImagen
- **Responsabilidad**: Modal para ver imágenes en pantalla completa
- **Funcionalidades**:
  - Visualización de imagen ampliada
  - Controles de navegación
  - Indicadores

### 8. InformacionAdicional
- **Responsabilidad**: Información adicional de la propiedad
- **Funcionalidades**:
  - Año de construcción
  - Fecha de disponibilidad
  - Fecha de publicación
  - Información del agente

## Utilidades

### propiedadUtils.js
Contiene funciones auxiliares para formatear datos:
- `formatearPrecio()`: Formatea precios con moneda
- `formatearEstado()`: Formatea el estado de la propiedad
- `formatearOperacion()`: Formatea el tipo de operación
- `construirUrlImagen()`: Construye URLs de imágenes
- `formatearFecha()`: Formatea fechas
- `formatearCaracteristica()`: Formatea características
- `agruparCaracteristicasPorCategoria()`: Agrupa características por categorías

## Beneficios de la Refactorización

1. **Mantenibilidad**: Cada componente tiene una responsabilidad específica
2. **Reutilización**: Los componentes pueden ser reutilizados en otras partes de la aplicación
3. **Legibilidad**: El código es más fácil de leer y entender
4. **Testing**: Cada componente puede ser testeado de forma independiente
5. **Escalabilidad**: Es más fácil agregar nuevas funcionalidades o modificar existentes

## Uso

El componente principal `PropiedadDetalle.jsx` importa y utiliza todos los componentes modulares, pasándoles las props necesarias. Cada componente maneja su propia lógica y estilos específicos.

## Estilos

Cada componente tiene su propio archivo CSS con estilos específicos. Los estilos generales de la página se mantienen en `PropiedadDetalle.css`.
