# 📚 DOCUMENTACIÓN DE BASE DE DATOS - GUÍA DE USO

## 🎯 **¿QUÉ ES ESTA DOCUMENTACIÓN?**

Esta documentación contiene **todos los nombres de campos, tablas y valores constantes** de la base de datos para mantener **consistencia** en todo el proyecto. Es la **fuente única de verdad** para trabajar con datos.

---

## 📁 **ARCHIVOS CREADOS**

### 1. **`DATABASE_SCHEMA.md`** - Documentación Completa
- **Descripción:** Documentación completa del esquema de la base de datos
- **Contenido:** 
  - Estructura de todas las tablas
  - Relaciones entre tablas
  - Índices y restricciones
  - Consultas comunes
  - Convenciones de nombres
  - Ejemplos de uso

### 2. **`src/constants/database.js`** - Constantes Frontend
- **Descripción:** Constantes para React/JavaScript
- **Contenido:**
  - Nombres de campos en camelCase
  - Enums y valores constantes
  - Funciones utilitarias
  - Mapeo entre frontend y backend

### 3. **`api/constants/DatabaseConstants.php`** - Constantes Backend
- **Descripción:** Constantes para PHP
- **Contenido:**
  - Nombres de campos en snake_case
  - Clases con constantes organizadas
  - Funciones utilitarias
  - Consultas comunes predefinidas

---

## 🚀 **CÓMO USAR ESTA DOCUMENTACIÓN**

### **📖 Para Desarrolladores Nuevos:**

1. **Lee `DATABASE_SCHEMA.md`** para entender la estructura completa
2. **Revisa las convenciones de nombres** en la sección correspondiente
3. **Usa las constantes** en lugar de escribir strings hardcodeados

### **💻 Para Frontend (React/JavaScript):**

```javascript
// ❌ MAL - Strings hardcodeados
const propiedad = {
    titulo: 'Casa',
    precio: 150000,
    operacion: 'venta' // ¿Es 'venta' o 'Venta' o 'VENTA'?
};

// ✅ BIEN - Usando constantes
import { PROPIEDAD_FIELDS, OPERACIONES, getOperacionLabel } from '../constants/database';

const propiedad = {
    [PROPIEDAD_FIELDS.TITULO]: 'Casa',
    [PROPIEDAD_FIELDS.PRECIO]: 150000,
    [PROPIEDAD_FIELDS.OPERACION]: OPERACIONES.VENTA
};

// Obtener label para mostrar
const operacionLabel = getOperacionLabel(OPERACIONES.VENTA); // "Venta"
```

### **🔧 Para Backend (PHP):**

```php
// ❌ MAL - Strings hardcodeados
$sql = "SELECT * FROM propiedades WHERE operacion = 'venta'";

// ✅ BIEN - Usando constantes
require_once 'api/constants/DatabaseConstants.php';

$sql = "SELECT * FROM " . TableNames::PROPIEDADES . 
       " WHERE " . PropiedadFields::OPERACION . " = '" . Operaciones::VENTA . "'";

// O usar consultas predefinidas
$sql = CommonQueries::PROPIEDADES_COMPLETAS;
```

---

## 🎯 **BENEFICIOS DE USAR ESTA DOCUMENTACIÓN**

### **✅ Consistencia:**
- Todos usan los mismos nombres de campos
- No hay errores de tipeo
- Valores constantes estandarizados

### **✅ Mantenibilidad:**
- Cambios centralizados
- Fácil de actualizar
- Documentación siempre actualizada

### **✅ Productividad:**
- Autocompletado en IDEs
- Menos errores de desarrollo
- Código más limpio

### **✅ Escalabilidad:**
- Fácil agregar nuevos campos
- Estructura clara para nuevos desarrolladores
- Estándares profesionales

---

## 📋 **EJEMPLOS PRÁCTICOS**

### **Ejemplo 1: Crear un filtro de propiedades**

```javascript
// Frontend
import { PROPIEDAD_FIELDS, OPERACIONES, ESTADOS_PROPIEDAD } from '../constants/database';

const filtros = {
    [PROPIEDAD_FIELDS.OPERACION]: OPERACIONES.VENTA,
    [PROPIEDAD_FIELDS.ESTADO]: ESTADOS_PROPIEDAD.DISPONIBLE,
    [PROPIEDAD_FIELDS.PRECIO_MIN]: 100000,
    [PROPIEDAD_FIELDS.PRECIO_MAX]: 200000
};
```

```php
// Backend
$filtros = [
    PropiedadFields::OPERACION => Operaciones::VENTA,
    PropiedadFields::ESTADO => EstadosPropiedad::DISPONIBLE,
    'precio_min' => 100000,
    'precio_max' => 200000
];
```

### **Ejemplo 2: Validar datos**

```javascript
// Frontend
import { isValidOperacion, isValidMoneda } from '../constants/database';

if (!isValidOperacion(operacion)) {
    throw new Error('Operación inválida');
}

if (!isValidMoneda(moneda)) {
    throw new Error('Moneda inválida');
}
```

```php
// Backend
if (!isValidOperacion($operacion)) {
    throw new Exception('Operación inválida');
}

if (!isValidMoneda($moneda)) {
    throw new Exception('Moneda inválida');
}
```

### **Ejemplo 3: Mapear datos entre frontend y backend**

```javascript
// Frontend - Recibir datos del backend
import { mapDbToFrontend } from '../constants/database';

const propiedadDb = {
    id: 1,
    titulo: 'Casa',
    precio: 150000,
    metros_cuadrados: 180
};

const propiedadFrontend = mapDbToFrontend(propiedadDb);
// Resultado: { id: 1, titulo: 'Casa', precio: 150000, metrosCuadrados: 180 }
```

```php
// Backend - Enviar datos al frontend
$propiedadFrontend = [
    'id' => 1,
    'titulo' => 'Casa',
    'precio' => 150000,
    'metrosCuadrados' => 180
];

$propiedadDb = mapFrontendToDb($propiedadFrontend);
// Resultado: ['id' => 1, 'titulo' => 'Casa', 'precio' => 150000, 'metros_cuadrados' => 180]
```

---

## 🔄 **ACTUALIZACIÓN DE LA DOCUMENTACIÓN**

### **¿Cuándo actualizar?**

1. **Nuevas tablas** → Actualizar `DATABASE_SCHEMA.md`
2. **Nuevos campos** → Actualizar constantes en ambos archivos
3. **Nuevos valores** → Actualizar enums correspondientes
4. **Cambios de estructura** → Actualizar consultas comunes

### **Proceso de actualización:**

1. **Actualizar la base de datos** (migración)
2. **Actualizar `DATABASE_SCHEMA.md`**
3. **Actualizar constantes frontend** (`database.js`)
4. **Actualizar constantes backend** (`DatabaseConstants.php`)
5. **Actualizar código existente** para usar nuevas constantes
6. **Probar** que todo funcione correctamente

---

## 📚 **RECURSOS ADICIONALES**

### **Para aprender más:**

- **MySQL Documentation:** https://dev.mysql.com/doc/
- **React Best Practices:** https://react.dev/learn
- **PHP PDO:** https://www.php.net/manual/en/book.pdo.php

### **Herramientas recomendadas:**

- **MySQL Workbench:** Para visualizar la base de datos
- **Postman:** Para probar APIs
- **VS Code:** Con extensiones para React y PHP

---

## 🎉 **CONCLUSIÓN**

Esta documentación te ayudará a:

- ✅ **Escribir código más limpio y consistente**
- ✅ **Evitar errores comunes de nombres de campos**
- ✅ **Mantener estándares profesionales**
- ✅ **Facilitar el trabajo en equipo**
- ✅ **Escalar el proyecto de manera ordenada**

**¡Úsala como tu referencia principal para todo lo relacionado con la base de datos!** 🚀

---

**Última actualización:** Enero 2024  
**Responsable:** Equipo de Desarrollo  
**Versión:** 1.0
