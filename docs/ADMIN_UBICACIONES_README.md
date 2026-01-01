# 🎛️ Sistema de Administración de Ubicaciones

## Descripción

El sistema de administración de ubicaciones permite gestionar de forma completa la estructura jerárquica de ubicaciones (Provincia → Ciudad → Barrio) para organizar las propiedades inmobiliarias de manera eficiente.

## 🚀 Acceso al Sistema

### 1. Iniciar Sesión como Administrador

1. **Inicia la aplicación React:**
   ```bash
   npm run dev
   ```

2. **Accede a la aplicación:**
   - URL: `http://localhost:5173`

3. **Inicia sesión como administrador:**
   - Email: `admin@example.com`
   - Contraseña: `Admin1234`

### 2. Acceder al Panel de Administración

1. **Haz clic en el ícono de usuario** (esquina superior derecha)
2. **Selecciona "Panel de Administración"** en el menú desplegable
3. **Navega a "Gestión de Ubicaciones"**

## 🎯 Funcionalidades Disponibles

### ✅ Crear Nueva Ubicación

1. **Haz clic en "Agregar Ubicación"**
2. **Completa el formulario:**
   - **Nombre:** Nombre de la ubicación
   - **Tipo:** Provincia, Ciudad o Barrio
   - **Ubicación Padre:** (Solo para ciudades y barrios)
   - **Código Postal:** (Opcional)
   - **Coordenadas:** Latitud y longitud (Opcional)
   - **Descripción:** (Opcional)
   - **Orden:** Para organizar la lista

3. **Haz clic en "Guardar"**

### ✅ Editar Ubicación Existente

1. **Busca la ubicación** en la lista
2. **Haz clic en el ícono de editar** (lápiz)
3. **Modifica los datos** en el formulario
4. **Haz clic en "Actualizar"**

### ✅ Eliminar Ubicación

1. **Busca la ubicación** en la lista
2. **Haz clic en el ícono de eliminar** (papelera)
3. **Confirma la eliminación**

> **Nota:** Las ubicaciones se eliminan de forma "soft delete" (se marcan como inactivas pero no se borran de la base de datos)

### ✅ Vista Jerárquica

- **Estructura en árbol:** Las ubicaciones se muestran organizadas jerárquicamente
- **Indentación:** Los niveles se muestran con sangría para mayor claridad
- **Iconos:** Diferentes iconos para provincias, ciudades y barrios

### ✅ Búsqueda y Filtros

- **Búsqueda por nombre:** Encuentra ubicaciones rápidamente
- **Filtro por tipo:** Muestra solo provincias, ciudades o barrios
- **Ordenamiento:** Las ubicaciones se ordenan por el campo "orden"

## 📋 Estructura de Datos

### Jerarquía de Ubicaciones

```
Provincia (ej: San Luis)
├── Ciudad (ej: San Luis Capital)
│   ├── Barrio (ej: Centro)
│   ├── Barrio (ej: La Florida)
│   └── Barrio (ej: Jardín de San Luis)
├── Ciudad (ej: Villa Mercedes)
│   ├── Barrio (ej: Centro Villa Mercedes)
│   └── Barrio (ej: Villa Reynolds)
└── Ciudad (ej: Merlo)
    ├── Barrio (ej: Centro Merlo)
    └── Barrio (ej: Rincón del Este)
```

### Campos de Ubicación

| Campo | Tipo | Descripción | Requerido |
|-------|------|-------------|-----------|
| `nombre` | Texto | Nombre de la ubicación | ✅ |
| `tipo` | Enum | provincia, ciudad, barrio | ✅ |
| `parent_id` | ID | ID de la ubicación padre | Solo para ciudades/barrios |
| `codigo_postal` | Texto | Código postal | ❌ |
| `latitud` | Decimal | Coordenada de latitud | ❌ |
| `longitud` | Decimal | Coordenada de longitud | ❌ |
| `descripcion` | Texto | Descripción adicional | ❌ |
| `orden` | Número | Orden de visualización | ❌ |
| `activa` | Boolean | Si está activa | ✅ |

## 🔧 Configuración Técnica

### Requisitos del Sistema

- ✅ **XAMPP corriendo** (Apache + MySQL)
- ✅ **Base de datos configurada** (`inmobiliariagenerica`)
- ✅ **API implementada** (carpeta `api` en XAMPP)
- ✅ **React app iniciada** (`npm run dev`)

### URLs Importantes

- **Frontend:** `http://localhost:5173`
- **Backend API:** `http://localhost/inmobiliariagenerica/api`
- **Panel Admin:** `http://localhost:5173/admin`
- **Gestión Ubicaciones:** `http://localhost:5173/admin/ubicaciones`

### Archivos del Sistema

```
src/
├── Pages/Admin/
│   ├── Admin.jsx              # Panel principal de administración
│   ├── Admin.css              # Estilos del panel
│   ├── AdminUbicaciones.jsx   # Página de gestión de ubicaciones
│   └── AdminUbicaciones.css   # Estilos de la página
├── Components/Admin/GestionUbicaciones/
│   ├── GestionUbicaciones.jsx # Componente principal
│   └── GestionUbicaciones.css # Estilos del componente
└── config/api.js              # Configuración de la API
```

## 🧪 Pruebas y Verificación

### 1. Verificar que la API funciona

Abre el archivo `test_admin_ubicaciones.html` en tu navegador para verificar que todo esté funcionando correctamente.

### 2. Pruebas Manuales

1. **Crear una nueva provincia:**
   - Nombre: "Córdoba"
   - Tipo: Provincia
   - Descripción: "Provincia de Córdoba, Argentina"

2. **Crear una nueva ciudad:**
   - Nombre: "Villa Carlos Paz"
   - Tipo: Ciudad
   - Ubicación Padre: Córdoba
   - Código Postal: "5152"

3. **Crear un nuevo barrio:**
   - Nombre: "Centro Villa Carlos Paz"
   - Tipo: Barrio
   - Ubicación Padre: Villa Carlos Paz

### 3. Verificar Funcionalidades

- ✅ Crear ubicaciones
- ✅ Editar ubicaciones
- ✅ Eliminar ubicaciones
- ✅ Vista jerárquica
- ✅ Búsqueda
- ✅ Filtros

## 🚨 Solución de Problemas

### Error: "No se pueden cargar las ubicaciones"

1. **Verifica que XAMPP esté corriendo**
2. **Verifica que la API esté en la carpeta correcta:**
   ```
   C:\xampp\htdocs\inmobiliariagenerica\api\
   ```
3. **Verifica que la base de datos esté configurada**
4. **Ejecuta el script de implementación si no lo has hecho**

### Error: "Acceso denegado"

1. **Asegúrate de estar logueado como administrador**
2. **Verifica que el usuario tenga rol 'admin'**
3. **Cierra sesión y vuelve a iniciar**

### Error: "Error de conexión"

1. **Verifica que React esté corriendo en el puerto 5173**
2. **Verifica que la API esté accesible**
3. **Revisa la configuración en `src/config/api.js`**

## 📞 Soporte

Si encuentras problemas:

1. **Revisa la consola del navegador** (F12)
2. **Verifica los logs de XAMPP**
3. **Ejecuta las pruebas del archivo HTML**
4. **Revisa la documentación completa en `SISTEMA_UBICACIONES_README.md`**

---

## 🎉 ¡Sistema Listo!

El sistema de administración de ubicaciones está completamente funcional y listo para usar. Ahora puedes:

- ✅ Gestionar ubicaciones de forma jerárquica
- ✅ Crear nuevas ubicaciones fácilmente
- ✅ Organizar las propiedades por ubicación
- ✅ Mejorar la experiencia de búsqueda de los usuarios

¡Disfruta administrando tu sistema de ubicaciones! 🚀
