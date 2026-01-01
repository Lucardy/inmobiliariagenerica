# Sistema de Ubicaciones Jerárquicas

## Descripción

Este sistema implementa una estructura jerárquica de ubicaciones para mejorar la búsqueda y organización de propiedades inmobiliarias. Permite gestionar ubicaciones de forma jerárquica: **Provincia → Ciudad → Barrio**, facilitando las búsquedas dinámicas y la administración de ubicaciones.

## Características

- ✅ **Estructura jerárquica**: Provincia → Ciudad → Barrio
- ✅ **Gestión completa**: Crear, editar, eliminar ubicaciones
- ✅ **Búsquedas eficientes**: Filtrar por ubicación padre/hija
- ✅ **Panel de administración**: Interfaz para gestionar ubicaciones
- ✅ **Filtros dinámicos**: Componente React para filtrar propiedades
- ✅ **API RESTful**: Endpoints completos para todas las operaciones
- ✅ **Datos de ejemplo**: Incluye ubicaciones de San Luis y otras provincias

## Estructura de Archivos

### Backend (PHP/MySQL)

```
api/
├── database/
│   ├── ubicaciones_tables.sql          # Estructura de la tabla ubicaciones
│   └── migrate_propiedades_ubicaciones.sql  # Migración para propiedades
├── models/
│   └── Ubicacion.php                   # Modelo de ubicaciones
├── controllers/
│   └── UbicacionController.php         # Controlador de ubicaciones
└── endpoints/ubicaciones/
    ├── read.php                        # GET - Leer ubicaciones
    ├── create.php                      # POST - Crear ubicación
    ├── update.php                      # PUT - Actualizar ubicación
    └── delete.php                      # DELETE - Eliminar ubicación
```

### Frontend (React)

```
src/Components/
├── Admin/GestionUbicaciones/
│   ├── GestionUbicaciones.jsx          # Panel de administración
│   └── GestionUbicaciones.css          # Estilos del panel
└── UI/FiltroUbicacion/
    ├── FiltroUbicacion.jsx             # Componente de filtros
    └── FiltroUbicacion.css             # Estilos de filtros
```

## Instalación y Configuración

### 1. Base de Datos

Ejecuta los siguientes scripts SQL en tu base de datos MySQL:

```sql
-- 1. Crear la tabla de ubicaciones
SOURCE api/database/ubicaciones_tables.sql;

-- 2. Migrar las propiedades existentes (opcional)
SOURCE api/database/migrate_propiedades_ubicaciones.sql;
```

### 2. Verificar la Instalación

Ejecuta el script de pruebas para verificar que todo funciona:

```bash
# En tu navegador, visita:
http://localhost/inmobiliariagenerica/test_ubicaciones.php
```

### 3. Integrar en el Frontend

#### Panel de Administración

Agrega el componente de gestión de ubicaciones a tu panel de administración:

```jsx
import GestionUbicaciones from './Components/Admin/GestionUbicaciones/GestionUbicaciones';

// En tu componente de admin
<GestionUbicaciones />
```

#### Filtros de Búsqueda

Integra el filtro de ubicaciones en tu catálogo de propiedades:

```jsx
import FiltroUbicacion from './Components/UI/FiltroUbicacion/FiltroUbicacion';

// En tu componente de catálogo
const [filtroUbicacion, setFiltroUbicacion] = useState(null);

const handleUbicacionChange = (ubicacion) => {
    setFiltroUbicacion(ubicacion);
    // Aplicar filtro a las propiedades
    filtrarPropiedadesPorUbicacion(ubicacion);
};

<FiltroUbicacion onUbicacionChange={handleUbicacionChange} />
```

## Uso de la API

### Endpoints Disponibles

#### GET /api/ubicaciones/read.php
- `?tipo=provincia` - Obtener solo provincias
- `?parent_id=1` - Obtener ubicaciones hijas
- `?arbol=true` - Obtener estructura completa en árbol
- `?filtros=true` - Obtener para filtros de búsqueda
- `?buscar=termino` - Buscar ubicaciones por nombre

#### POST /api/ubicaciones/create.php
```json
{
    "nombre": "Nueva Ciudad",
    "tipo": "ciudad",
    "parent_id": 1,
    "codigo_postal": "1234",
    "descripcion": "Descripción opcional",
    "orden": 1
}
```

#### PUT /api/ubicaciones/update.php?id=1
```json
{
    "nombre": "Ciudad Actualizada",
    "tipo": "ciudad",
    "parent_id": 1,
    "activa": true
}
```

#### DELETE /api/ubicaciones/delete.php?id=1
Elimina (soft delete) una ubicación.

## Estructura de Datos

### Tabla `ubicaciones`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | INT | ID único |
| `nombre` | VARCHAR(150) | Nombre de la ubicación |
| `tipo` | ENUM | 'provincia', 'ciudad', 'barrio', 'zona' |
| `parent_id` | INT | ID de la ubicación padre (NULL para provincias) |
| `codigo_postal` | VARCHAR(20) | Código postal (opcional) |
| `latitud` | DECIMAL(10,8) | Coordenada latitud (opcional) |
| `longitud` | DECIMAL(11,8) | Coordenada longitud (opcional) |
| `descripcion` | TEXT | Descripción (opcional) |
| `activa` | BOOLEAN | Estado activo/inactivo |
| `orden` | INT | Orden de visualización |

### Relación con Propiedades

La tabla `propiedades` se extiende con:
- `ubicacion_id` - ID de la ciudad
- `ubicacion_barrio_id` - ID del barrio (opcional)

## Ejemplos de Uso

### 1. Obtener Provincias
```javascript
const response = await fetch('/api/ubicaciones/read.php?tipo=provincia');
const provincias = await response.json();
```

### 2. Obtener Ciudades de una Provincia
```javascript
const response = await fetch('/api/ubicaciones/read.php?parent_id=1');
const ciudades = await response.json();
```

### 3. Crear Nueva Ciudad
```javascript
const nuevaCiudad = {
    nombre: "Villa Nueva",
    tipo: "ciudad",
    parent_id: 1,
    codigo_postal: "1234"
};

const response = await fetch('/api/ubicaciones/create.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(nuevaCiudad)
});
```

### 4. Filtrar Propiedades por Ubicación
```javascript
const filtrarPorUbicacion = (propiedades, ubicacion) => {
    if (!ubicacion.provincia) return propiedades;
    
    return propiedades.filter(propiedad => {
        if (ubicacion.barrio) {
            return propiedad.ubicacion_barrio_id === ubicacion.barrio.id;
        }
        if (ubicacion.ciudad) {
            return propiedad.ubicacion_id === ubicacion.ciudad.id;
        }
        // Filtrar por provincia (requiere JOIN con ubicaciones)
        return true;
    });
};
```

## Ventajas del Sistema

1. **Búsquedas Eficientes**: Los usuarios pueden buscar propiedades de forma jerárquica
2. **Administración Fácil**: Panel intuitivo para gestionar ubicaciones
3. **Escalabilidad**: Fácil agregar nuevas ubicaciones y niveles
4. **Flexibilidad**: Soporte para coordenadas, códigos postales, etc.
5. **Compatibilidad**: Mantiene las columnas originales de propiedades

## Datos de Ejemplo Incluidos

El sistema incluye datos de ejemplo para:
- **San Luis**: San Luis Capital, Villa Mercedes, Merlo, Carpintería, La Toma
- **Buenos Aires**: La Plata, Mar del Plata, Bahía Blanca
- **Córdoba**: Córdoba Capital, Villa Carlos Paz, Alta Gracia
- **Mendoza**: Mendoza Capital, San Rafael, Malargüe

## Próximos Pasos

1. **Integrar filtros** en el catálogo de propiedades
2. **Actualizar formularios** de propiedades para usar ubicaciones
3. **Implementar búsquedas** por ubicación en la API
4. **Agregar validaciones** adicionales
5. **Optimizar consultas** para mejor rendimiento

## Soporte

Si encuentras algún problema o tienes preguntas sobre la implementación, revisa:
1. Los logs de error de PHP
2. La consola del navegador
3. El script de pruebas `test_ubicaciones.php`
4. La configuración de la base de datos
