# 📊 ESQUEMA DE BASE DE DATOS - INMOBILIARIA

## 🏗️ **ESTRUCTURA GENERAL**

**Base de Datos:** `inmobiliariagenerica`  
**Motor:** MySQL/MariaDB  
**Versión:** 8.0+  
**Charset:** UTF-8  
**Collation:** utf8mb4_unicode_ci  

---

## 📋 **TABLAS PRINCIPALES**

### 1. **`propiedades`** - Tabla Principal de Propiedades
**Descripción:** Almacena todas las propiedades inmobiliarias del sistema

| Columna | Tipo | Null | Default | Descripción |
|---------|------|------|---------|-------------|
| `id` | INT | NO | AUTO_INCREMENT | Clave primaria |
| `codigo_propiedad` | VARCHAR(50) | YES | NULL | Código único de la propiedad (ej: PROP-000001) |
| `usuario_id` | INT | NO | - | FK a usuarios.id |
| `tipo_propiedad_id` | INT | NO | - | FK a tipos_propiedad.id |
| `titulo` | VARCHAR(255) | NO | - | Título de la propiedad |
| `descripcion` | TEXT | YES | NULL | Descripción detallada |
| `operacion` | ENUM('venta','alquiler','alquiler_temporal') | NO | - | Tipo de operación |
| `estado` | ENUM('disponible','reservada','vendida','alquilada') | NO | 'disponible' | Estado actual |
| `precio` | DECIMAL(15,2) | NO | - | Precio principal |
| `moneda` | ENUM('USD','ARS','EUR') | NO | 'USD' | Moneda del precio |
| `precio_oferta` | DECIMAL(15,2) | YES | NULL | Precio de oferta (si aplica) |
| `expensas` | DECIMAL(10,2) | YES | NULL | Monto de expensas (para alquileres) |
| `provincia` | VARCHAR(100) | YES | NULL | Provincia (texto libre) |
| `ciudad` | VARCHAR(100) | YES | NULL | Ciudad (texto libre) |
| `barrio` | VARCHAR(100) | YES | NULL | Barrio (texto libre) |
| `direccion` | TEXT | YES | NULL | Dirección completa |
| `ubicacion_id` | INT | YES | NULL | FK a ubicaciones.id (ciudad) |
| `ubicacion_barrio_id` | INT | YES | NULL | FK a ubicaciones.id (barrio) |
| `metros_cuadrados` | DECIMAL(8,2) | YES | NULL | Metros cuadrados |
| `habitaciones` | INT | YES | NULL | Número de habitaciones |
| `banos` | INT | YES | NULL | Número de baños |
| `ambientes` | INT | YES | NULL | Número de ambientes |
| `ano_construccion` | INT | YES | NULL | Año de construcción |
| `disponible_desde` | DATE | YES | NULL | Fecha de disponibilidad |
| `contacto_telefono` | VARCHAR(20) | YES | NULL | Teléfono de contacto directo |
| `contacto_email` | VARCHAR(255) | YES | NULL | Email de contacto directo |
| `activa` | BOOLEAN | NO | TRUE | Si la propiedad está activa |
| `destacada` | BOOLEAN | NO | FALSE | Si es propiedad destacada |
| `destacada_hasta` | DATE | YES | NULL | Fecha hasta cuando es destacada |
| `created_at` | TIMESTAMP | NO | CURRENT_TIMESTAMP | Fecha de creación |
| `updated_at` | TIMESTAMP | NO | CURRENT_TIMESTAMP ON UPDATE | Fecha de última actualización |

**Índices:**
- `PRIMARY KEY` (`id`)
- `UNIQUE KEY` (`codigo_propiedad`)
- `idx_propiedades_codigo` (`codigo_propiedad`)
- `idx_propiedades_disponible_desde` (`disponible_desde`)
- `idx_propiedades_precio` (`precio`)
- `idx_propiedades_metros` (`metros_cuadrados`)
- `idx_propiedades_fecha_creacion` (`created_at`)

---

### 2. **`usuarios`** - Usuarios del Sistema
**Descripción:** Almacena información de usuarios (agentes, administradores, clientes)

| Columna | Tipo | Null | Default | Descripción |
|---------|------|------|---------|-------------|
| `id` | INT | NO | AUTO_INCREMENT | Clave primaria |
| `nombre` | VARCHAR(100) | NO | - | Nombre del usuario |
| `apellido` | VARCHAR(100) | NO | - | Apellido del usuario |
| `email` | VARCHAR(255) | NO | - | Email único |
| `password` | VARCHAR(255) | NO | - | Contraseña hasheada |
| `telefono` | VARCHAR(20) | YES | NULL | Teléfono |
| `avatar` | VARCHAR(255) | YES | NULL | URL del avatar |
| `fecha_nacimiento` | DATE | YES | NULL | Fecha de nacimiento |
| `direccion` | TEXT | YES | NULL | Dirección completa |
| `documento_tipo` | ENUM('DNI','CUIL','CUIT','PASAPORTE') | YES | 'DNI' | Tipo de documento |
| `documento_numero` | VARCHAR(20) | YES | NULL | Número de documento |
| `rol` | ENUM('admin','agente','cliente') | NO | 'cliente' | Rol del usuario |
| `activo` | BOOLEAN | NO | TRUE | Si el usuario está activo |
| `email_verificado` | BOOLEAN | NO | FALSE | Si el email está verificado |
| `created_at` | TIMESTAMP | NO | CURRENT_TIMESTAMP | Fecha de creación |
| `updated_at` | TIMESTAMP | NO | CURRENT_TIMESTAMP ON UPDATE | Fecha de última actualización |

---

### 3. **`tipos_propiedad`** - Tipos de Propiedades
**Descripción:** Catálogo de tipos de propiedades disponibles

| Columna | Tipo | Null | Default | Descripción |
|---------|------|------|---------|-------------|
| `id` | INT | NO | AUTO_INCREMENT | Clave primaria |
| `nombre` | VARCHAR(100) | NO | - | Nombre del tipo |
| `descripcion` | TEXT | YES | NULL | Descripción |
| `icono` | VARCHAR(50) | YES | NULL | Nombre del icono |
| `activo` | BOOLEAN | NO | TRUE | Si el tipo está activo |
| `created_at` | TIMESTAMP | NO | CURRENT_TIMESTAMP | Fecha de creación |
| `updated_at` | TIMESTAMP | NO | CURRENT_TIMESTAMP ON UPDATE | Fecha de última actualización |

**Tipos Activos:**
- Casas
- Terrenos
- Locales Comerciales
- Complejos de Cabañas
- Campos
- Fracciones
- Tinglados
- Fondos de Comercio

---

### 4. **`ubicaciones`** - Ubicaciones Jerárquicas
**Descripción:** Estructura jerárquica de ubicaciones (Provincia → Ciudad → Barrio)

| Columna | Tipo | Null | Default | Descripción |
|---------|------|------|---------|-------------|
| `id` | INT | NO | AUTO_INCREMENT | Clave primaria |
| `nombre` | VARCHAR(100) | NO | - | Nombre de la ubicación |
| `tipo` | ENUM('provincia','ciudad','barrio') | NO | - | Tipo de ubicación |
| `parent_id` | INT | YES | NULL | FK a ubicaciones.id (padre) |
| `codigo_postal` | VARCHAR(10) | YES | NULL | Código postal |
| `codigo_postal_principal` | VARCHAR(20) | YES | NULL | Código postal principal |
| `descripcion` | TEXT | YES | NULL | Descripción |
| `zona_horaria` | VARCHAR(50) | YES | 'America/Argentina/Buenos_Aires' | Zona horaria |
| `activa` | BOOLEAN | NO | TRUE | Si la ubicación está activa |
| `created_at` | TIMESTAMP | NO | CURRENT_TIMESTAMP | Fecha de creación |
| `updated_at` | TIMESTAMP | NO | CURRENT_TIMESTAMP ON UPDATE | Fecha de última actualización |

**Estructura Jerárquica:**
```
San Luis (provincia)
├── San Luis Capital (ciudad)
│   ├── Centro (barrio)
│   ├── Nueva Galia (barrio)
│   └── ...
├── Villa Mercedes (ciudad)
│   ├── Centro Villa Mercedes (barrio)
│   ├── Villa Reynolds (barrio)
│   └── ...
└── Merlo (ciudad)
    ├── Centro Merlo (barrio)
    ├── Rincón del Este (barrio)
    └── ...
```

---

### 5. **`caracteristicas`** - Características de Propiedades
**Descripción:** Catálogo de características disponibles para propiedades

| Columna | Tipo | Null | Default | Descripción |
|---------|------|------|---------|-------------|
| `id` | INT | NO | AUTO_INCREMENT | Clave primaria |
| `nombre` | VARCHAR(100) | NO | - | Nombre de la característica |
| `descripcion` | TEXT | YES | NULL | Descripción |
| `tipo` | ENUM('texto','numero','booleano','lista') | NO | 'texto' | Tipo de valor |
| `activo` | BOOLEAN | NO | TRUE | Si la característica está activa |
| `created_at` | TIMESTAMP | NO | CURRENT_TIMESTAMP | Fecha de creación |
| `updated_at` | TIMESTAMP | NO | CURRENT_TIMESTAMP ON UPDATE | Fecha de última actualización |

**Características Principales:**
- Metros cuadrados
- Habitaciones
- Baños
- Ambientes
- Año de construcción
- Orientación
- Estado
- Aire acondicionado
- Calefacción
- Balcón
- Jardín
- Garage
- Piscina
- etc.

---

### 6. **`propiedad_caracteristicas`** - Relación Propiedades-Características
**Descripción:** Tabla de relación muchos a muchos entre propiedades y características

| Columna | Tipo | Null | Default | Descripción |
|---------|------|------|---------|-------------|
| `id` | INT | NO | AUTO_INCREMENT | Clave primaria |
| `propiedad_id` | INT | NO | - | FK a propiedades.id |
| `caracteristica_id` | INT | NO | - | FK a caracteristicas.id |
| `valor` | TEXT | NO | - | Valor de la característica |
| `created_at` | TIMESTAMP | NO | CURRENT_TIMESTAMP | Fecha de creación |

---

### 7. **`imagenes_propiedades`** - Imágenes de Propiedades
**Descripción:** Almacena las imágenes asociadas a cada propiedad

| Columna | Tipo | Null | Default | Descripción |
|---------|------|------|---------|-------------|
| `id` | INT | NO | AUTO_INCREMENT | Clave primaria |
| `propiedad_id` | INT | NO | - | FK a propiedades.id |
| `url` | VARCHAR(500) | NO | - | URL de la imagen |
| `titulo` | VARCHAR(255) | YES | NULL | Título de la imagen |
| `descripcion` | TEXT | YES | NULL | Descripción |
| `orden` | INT | NO | 0 | Orden de visualización |
| `principal` | BOOLEAN | NO | FALSE | Si es imagen principal |
| `activa` | BOOLEAN | NO | TRUE | Si la imagen está activa |
| `created_at` | TIMESTAMP | NO | CURRENT_TIMESTAMP | Fecha de creación |

---

### 8. **`banners`** - Banners del Sitio
**Descripción:** Banners promocionales del sitio web

| Columna | Tipo | Null | Default | Descripción |
|---------|------|------|---------|-------------|
| `id` | INT | NO | AUTO_INCREMENT | Clave primaria |
| `titulo` | VARCHAR(255) | NO | - | Título del banner |
| `descripcion` | TEXT | YES | NULL | Descripción |
| `imagen_url` | VARCHAR(500) | NO | - | URL de la imagen |
| `enlace` | VARCHAR(500) | YES | NULL | Enlace del banner |
| `orden` | INT | NO | 0 | Orden de visualización |
| `activo` | BOOLEAN | NO | TRUE | Si el banner está activo |
| `fecha_inicio` | DATE | YES | NULL | Fecha de inicio |
| `fecha_fin` | DATE | YES | NULL | Fecha de fin |
| `created_at` | TIMESTAMP | NO | CURRENT_TIMESTAMP | Fecha de creación |
| `updated_at` | TIMESTAMP | NO | CURRENT_TIMESTAMP ON UPDATE | Fecha de última actualización |

---

### 9. **`contactos`** - Contactos de Interés
**Descripción:** Contactos de usuarios interesados en propiedades

| Columna | Tipo | Null | Default | Descripción |
|---------|------|------|---------|-------------|
| `id` | INT | NO | AUTO_INCREMENT | Clave primaria |
| `nombre` | VARCHAR(100) | NO | - | Nombre del contacto |
| `email` | VARCHAR(255) | NO | - | Email del contacto |
| `telefono` | VARCHAR(20) | YES | NULL | Teléfono |
| `mensaje` | TEXT | YES | NULL | Mensaje del contacto |
| `propiedad_id` | INT | YES | NULL | FK a propiedades.id |
| `estado` | ENUM('nuevo','en_proceso','respondido','cerrado') | NO | 'nuevo' | Estado del contacto |
| `created_at` | TIMESTAMP | NO | CURRENT_TIMESTAMP | Fecha de creación |
| `updated_at` | TIMESTAMP | NO | CURRENT_TIMESTAMP ON UPDATE | Fecha de última actualización |

---

## 🆕 **TABLAS NUEVAS (OPTIMIZACIÓN)**

### 10. **`favoritos`** - Propiedades Favoritas
**Descripción:** Propiedades marcadas como favoritas por los usuarios

| Columna | Tipo | Null | Default | Descripción |
|---------|------|------|---------|-------------|
| `id` | INT | NO | AUTO_INCREMENT | Clave primaria |
| `usuario_id` | INT | NO | - | FK a usuarios.id |
| `propiedad_id` | INT | NO | - | FK a propiedades.id |
| `created_at` | TIMESTAMP | NO | CURRENT_TIMESTAMP | Fecha de creación |

**Índices:**
- `UNIQUE KEY` (`usuario_id`, `propiedad_id`)
- `idx_favoritos_usuario` (`usuario_id`)
- `idx_favoritos_propiedad` (`propiedad_id`)

---

### 11. **`visitas_propiedades`** - Analytics de Visitas
**Descripción:** Registro de visitas a propiedades para analytics

| Columna | Tipo | Null | Default | Descripción |
|---------|------|------|---------|-------------|
| `id` | INT | NO | AUTO_INCREMENT | Clave primaria |
| `propiedad_id` | INT | NO | - | FK a propiedades.id |
| `usuario_id` | INT | YES | NULL | FK a usuarios.id (si está logueado) |
| `ip_address` | VARCHAR(45) | NO | - | IP del visitante |
| `user_agent` | TEXT | YES | NULL | User agent del navegador |
| `fecha_visita` | TIMESTAMP | NO | CURRENT_TIMESTAMP | Fecha de la visita |

**Índices:**
- `idx_visitas_propiedad` (`propiedad_id`)
- `idx_visitas_fecha` (`fecha_visita`)

---

### 12. **`historial_precios`** - Historial de Cambios de Precio
**Descripción:** Auditoría de cambios de precios en propiedades

| Columna | Tipo | Null | Default | Descripción |
|---------|------|------|---------|-------------|
| `id` | INT | NO | AUTO_INCREMENT | Clave primaria |
| `propiedad_id` | INT | NO | - | FK a propiedades.id |
| `precio_anterior` | DECIMAL(15,2) | NO | - | Precio anterior |
| `precio_nuevo` | DECIMAL(15,2) | NO | - | Precio nuevo |
| `fecha_cambio` | TIMESTAMP | NO | CURRENT_TIMESTAMP | Fecha del cambio |
| `motivo_cambio` | VARCHAR(255) | YES | NULL | Motivo del cambio |
| `usuario_id` | INT | YES | NULL | FK a usuarios.id (quien hizo el cambio) |

**Índices:**
- `idx_historial_propiedad` (`propiedad_id`)
- `idx_historial_fecha` (`fecha_cambio`)

---

### 13. **`configuracion_sistema`** - Configuración del Sistema
**Descripción:** Configuraciones dinámicas del sistema

| Columna | Tipo | Null | Default | Descripción |
|---------|------|------|---------|-------------|
| `id` | INT | NO | AUTO_INCREMENT | Clave primaria |
| `clave` | VARCHAR(100) | NO | - | Clave de configuración |
| `valor` | TEXT | NO | - | Valor de la configuración |
| `descripcion` | TEXT | YES | NULL | Descripción |
| `tipo` | ENUM('texto','numero','booleano','json') | NO | 'texto' | Tipo de valor |
| `activo` | BOOLEAN | NO | TRUE | Si la configuración está activa |
| `created_at` | TIMESTAMP | NO | CURRENT_TIMESTAMP | Fecha de creación |
| `updated_at` | TIMESTAMP | NO | CURRENT_TIMESTAMP ON UPDATE | Fecha de última actualización |

**Configuraciones Principales:**
- `moneda_principal`: USD
- `monedas_aceptadas`: ["USD", "ARS", "EUR"]
- `propiedades_por_pagina`: 12
- `dias_destacada`: 30
- `contacto_whatsapp`: +54 11 1234-5678
- `contacto_email`: info@inmobiliaria.com
- `mostrar_precios`: true
- `requerir_registro_contacto`: false

---

## 🔗 **RELACIONES PRINCIPALES**

### **Diagrama de Relaciones:**
```
usuarios (1) ←→ (N) propiedades
tipos_propiedad (1) ←→ (N) propiedades
ubicaciones (1) ←→ (N) propiedades (ubicacion_id)
ubicaciones (1) ←→ (N) propiedades (ubicacion_barrio_id)
propiedades (1) ←→ (N) propiedad_caracteristicas
caracteristicas (1) ←→ (N) propiedad_caracteristicas
propiedades (1) ←→ (N) imagenes_propiedades
propiedades (1) ←→ (N) contactos
usuarios (1) ←→ (N) favoritos
propiedades (1) ←→ (N) favoritos
propiedades (1) ←→ (N) visitas_propiedades
propiedades (1) ←→ (N) historial_precios
```

---

## 📊 **VISTAS OPTIMIZADAS**

### **`propiedades_completas`**
Vista que combina toda la información de una propiedad en una sola consulta:
- Datos básicos de la propiedad
- Información del tipo de propiedad
- Datos del usuario propietario
- Ubicaciones (ciudad y barrio)
- Contadores de imágenes, características, favoritos y visitas

### **`propiedades_caracteristicas_agrupadas`**
Vista que agrupa las características de cada propiedad en formato JSON para consultas eficientes.

---

## 🎯 **CONVENCIONES DE NOMBRES**

### **Variables Frontend (JavaScript/React):**
```javascript
// Propiedades
const propiedad = {
    id: 1,
    codigoPropiedad: 'PROP-000001',
    titulo: 'Casa Familiar',
    descripcion: 'Hermosa casa...',
    operacion: 'venta', // 'venta', 'alquiler', 'alquiler_temporal'
    estado: 'disponible', // 'disponible', 'reservada', 'vendida', 'alquilada'
    precio: 150000.00,
    moneda: 'USD', // 'USD', 'ARS', 'EUR'
    precioOferta: 140000.00,
    expensas: 500.00,
    provincia: 'San Luis',
    ciudad: 'San Luis Capital',
    barrio: 'Centro',
    direccion: 'Av. Principal 123',
    ubicacionId: 2,
    ubicacionBarrioId: 5,
    metrosCuadrados: 180.00,
    habitaciones: 3,
    banos: 2,
    ambientes: 5,
    anoConstruccion: 2010,
    disponibleDesde: '2024-01-15',
    contactoTelefono: '+54 11 1234-5678',
    contactoEmail: 'contacto@inmobiliaria.com',
    activa: true,
    destacada: false,
    destacadaHasta: null,
    createdAt: '2024-01-01T10:00:00Z',
    updatedAt: '2024-01-01T10:00:00Z'
};

// Usuarios
const usuario = {
    id: 1,
    nombre: 'Juan',
    apellido: 'Pérez',
    email: 'juan@email.com',
    telefono: '+54 11 1234-5678',
    avatar: '/uploads/avatar.jpg',
    fechaNacimiento: '1990-01-01',
    direccion: 'Calle 123, San Luis',
    documentoTipo: 'DNI',
    documentoNumero: '12345678',
    rol: 'agente', // 'admin', 'agente', 'cliente'
    activo: true,
    emailVerificado: true,
    createdAt: '2024-01-01T10:00:00Z',
    updatedAt: '2024-01-01T10:00:00Z'
};

// Ubicaciones
const ubicacion = {
    id: 1,
    nombre: 'San Luis Capital',
    tipo: 'ciudad', // 'provincia', 'ciudad', 'barrio'
    parentId: 1,
    codigoPostal: '5700',
    codigoPostalPrincipal: '5700',
    descripcion: 'Capital de San Luis',
    zonaHoraria: 'America/Argentina/Buenos_Aires',
    activa: true,
    createdAt: '2024-01-01T10:00:00Z',
    updatedAt: '2024-01-01T10:00:00Z'
};

// Tipos de Propiedad
const tipoPropiedad = {
    id: 1,
    nombre: 'Casas',
    descripcion: 'Casas unifamiliares y residenciales',
    icono: 'home',
    activo: true,
    createdAt: '2024-01-01T10:00:00Z',
    updatedAt: '2024-01-01T10:00:00Z'
};
```

### **Variables Backend (PHP):**
```php
// Propiedades
$propiedad = [
    'id' => 1,
    'codigo_propiedad' => 'PROP-000001',
    'titulo' => 'Casa Familiar',
    'descripcion' => 'Hermosa casa...',
    'operacion' => 'venta',
    'estado' => 'disponible',
    'precio' => 150000.00,
    'moneda' => 'USD',
    'precio_oferta' => 140000.00,
    'expensas' => 500.00,
    'provincia' => 'San Luis',
    'ciudad' => 'San Luis Capital',
    'barrio' => 'Centro',
    'direccion' => 'Av. Principal 123',
    'ubicacion_id' => 2,
    'ubicacion_barrio_id' => 5,
    'metros_cuadrados' => 180.00,
    'habitaciones' => 3,
    'banos' => 2,
    'ambientes' => 5,
    'ano_construccion' => 2010,
    'disponible_desde' => '2024-01-15',
    'contacto_telefono' => '+54 11 1234-5678',
    'contacto_email' => 'contacto@inmobiliaria.com',
    'activa' => true,
    'destacada' => false,
    'destacada_hasta' => null,
    'created_at' => '2024-01-01 10:00:00',
    'updated_at' => '2024-01-01 10:00:00'
];
```

---

## 🔧 **CONSULTAS COMUNES**

### **Obtener Propiedades con Filtros:**
```sql
SELECT p.*, tp.nombre as tipo_propiedad_nombre, tp.icono as tipo_propiedad_icono,
       u.nombre as usuario_nombre, u.apellido as usuario_apellido,
       ub_ciudad.nombre as ubicacion_ciudad_nombre,
       ub_barrio.nombre as ubicacion_barrio_nombre
FROM propiedades p
LEFT JOIN tipos_propiedad tp ON p.tipo_propiedad_id = tp.id
LEFT JOIN usuarios u ON p.usuario_id = u.id
LEFT JOIN ubicaciones ub_ciudad ON p.ubicacion_id = ub_ciudad.id
LEFT JOIN ubicaciones ub_barrio ON p.ubicacion_barrio_id = ub_barrio.id
WHERE p.activa = 1
  AND p.operacion = 'venta'
  AND p.precio BETWEEN 100000 AND 200000
  AND p.ubicacion_id = 2
ORDER BY p.destacada DESC, p.created_at DESC
LIMIT 12 OFFSET 0;
```

### **Obtener Características de una Propiedad:**
```sql
SELECT c.nombre, pc.valor
FROM propiedad_caracteristicas pc
JOIN caracteristicas c ON pc.caracteristica_id = c.id
WHERE pc.propiedad_id = 1 AND c.activo = 1
ORDER BY c.nombre;
```

### **Obtener Ubicaciones Jerárquicas:**
```sql
SELECT u.*, 
       p.nombre as padre_nombre,
       p.tipo as padre_tipo
FROM ubicaciones u
LEFT JOIN ubicaciones p ON u.parent_id = p.id
WHERE u.activa = 1
ORDER BY u.tipo, u.nombre;
```

---

## 📝 **NOTAS IMPORTANTES**

1. **Códigos de Propiedad:** Se generan automáticamente con formato `PROP-XXXXXX`
2. **Ubicaciones:** Mantener jerarquía Provincia → Ciudad → Barrio
3. **Características:** Sincronizadas con datos de propiedades
4. **Imágenes:** Una imagen por propiedad debe tener `principal = true`
5. **Favoritos:** Un usuario no puede tener la misma propiedad dos veces
6. **Configuraciones:** Usar `configuracion_sistema` para parámetros dinámicos
7. **Auditoría:** Todos los cambios de precio se registran en `historial_precios`

---

## 🚀 **PRÓXIMAS MEJORAS SUGERIDAS**

1. **Full-Text Search:** Implementar búsqueda de texto completo
2. **Cache:** Agregar sistema de cache para consultas frecuentes
3. **Particionamiento:** Particionar por ubicación para grandes volúmenes
4. **Backup Automático:** Implementar backups automáticos
5. **Logs de Auditoría:** Tabla para logs de acciones de usuarios

---

**Última Actualización:** Enero 2024  
**Versión del Esquema:** 2.0  
**Responsable:** Equipo de Desarrollo
