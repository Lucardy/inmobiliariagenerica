# 🗄️ Instrucciones para Importar la Base de Datos

## 📋 Archivos Creados

### ✅ **Archivos Principales:**
1. **`inmobiliariagenerica_limpio.sql`** - Base de datos principal (limpiada y optimizada)
2. **`datos_adicionales_produccion.sql`** - Datos adicionales para producción
3. **`limpiar_sql.php`** - Script de limpieza (ya ejecutado)

## 🚀 Pasos para Importar en el Hosting

### **Paso 1: Importar Base de Datos Principal**
1. Accede a **phpMyAdmin** de tu hosting
2. Selecciona la base de datos **`u239851822_cip`**
3. Ve a la pestaña **"Importar"**
4. Selecciona el archivo **`inmobiliariagenerica_limpio.sql`**
5. Configuración recomendada:
   - **Formato:** SQL
   - **Codificación:** `utf8mb4_unicode_ci`
   - **Tamaño máximo:** 50MB
6. Haz clic en **"Continuar"**

### **Paso 2: Importar Datos Adicionales (Opcional)**
1. En la misma base de datos, ve a **"Importar"** nuevamente
2. Selecciona el archivo **`datos_adicionales_produccion.sql`**
3. Usa la misma configuración
4. Haz clic en **"Continuar"**

## ✅ **Mejoras Implementadas**

### **🔧 Correcciones de Codificación:**
- ✅ Corregidos caracteres especiales (ó, í, ñ)
- ✅ Eliminados caracteres corruptos (├, ┤)
- ✅ Codificación UTF-8 consistente

### **🏠 Datos de Prueba Optimizados:**
- ✅ **CIP-001:** Casa en Villa Mercedes - Zona Centro ($45M ARS)
- ✅ **CIP-002:** Departamento en Barrio Norte ($35M ARS)
- ✅ **CIP-003:** Casa Quinta en Zona Residencial ($65M ARS)

### **📍 Coordenadas Geográficas:**
- ✅ Coordenadas reales de Villa Mercedes, San Luis
- ✅ Eliminadas coordenadas inválidas (99.99999999)
- ✅ URLs de Google Maps funcionales

### **📊 Datos Adicionales (Opcional):**
- ✅ Más tipos de propiedad (Local Comercial, Terreno, Cochera)
- ✅ Más ubicaciones (San Luis Capital, Merlo, La Punta)
- ✅ Propiedades adicionales (alquiler, local comercial)
- ✅ Configuración del sistema
- ✅ Banners adicionales

## 🔍 **Verificación Post-Importación**

### **Verificar que se importaron correctamente:**
```sql
-- Verificar tablas principales
SELECT COUNT(*) FROM propiedades;
SELECT COUNT(*) FROM caracteristicas;
SELECT COUNT(*) FROM tipos_propiedad;
SELECT COUNT(*) FROM ubicaciones;

-- Verificar datos de prueba
SELECT codigo_propiedad, titulo, precio FROM propiedades WHERE codigo_propiedad LIKE 'CIP-%';
```

### **Verificar codificación:**
```sql
-- Verificar que los caracteres especiales se vean correctamente
SELECT nombre, descripcion FROM caracteristicas WHERE descripcion LIKE '%ó%';
```

## 🚨 **Posibles Errores y Soluciones**

### **Error: "Table already exists"**
- **Solución:** Elimina las tablas existentes antes de importar

### **Error: "Invalid character set"**
- **Solución:** Cambia la codificación a `utf8mb4_unicode_ci`

### **Error: "File too large"**
- **Solución:** 
  1. Importa solo el archivo principal primero
  2. Luego importa los datos adicionales por separado

### **Error: "Access denied"**
- **Solución:** Verifica que el usuario tenga permisos de CREATE TABLE

## 📝 **Notas Importantes**

- ✅ **Backup:** Siempre haz backup antes de importar
- ✅ **Orden:** Importa primero el archivo principal, luego los adicionales
- ✅ **Verificación:** Revisa que todos los datos se importaron correctamente
- ✅ **Configuración:** Actualiza las variables de entorno con los datos del hosting

## 🎯 **Resultado Final**

Después de la importación tendrás:
- ✅ Base de datos limpia y optimizada
- ✅ Datos de prueba realistas
- ✅ Codificación correcta
- ✅ Estructura completa para producción
- ✅ Configuración del sistema lista

¡Tu base de datos está lista para producción! 🎉
