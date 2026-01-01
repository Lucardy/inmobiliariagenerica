# 📋 Catálogo Completo de Características - Inmobiliaria Genérica

## 🏗️ Estructura de la Tabla `caracteristicas`

La tabla de características permite definir propiedades flexibles y escalables para cualquier tipo de inmueble.

### **Campos de la Tabla:**
- `id` - Clave primaria autoincremental
- `nombre` - Nombre único de la característica
- `tipo` - Tipo de valor: 'numero', 'texto', 'booleano'
- `unidad` - Unidad de medida (ej: m², USD, años)
- `descripcion` - Descripción detallada
- `activo` - Si la característica está activa
- `orden` - Orden de visualización
- `created_at` - Fecha de creación
- `updated_at` - Fecha de última actualización

---

## 📊 Catálogo Completo de Características

### **🏠 Características Básicas de Construcción**

| ID | Nombre | Tipo | Unidad | Descripción |
|----|--------|------|--------|-------------|
| 1 | Metros cuadrados | numero | m² | Superficie total de la propiedad |
| 2 | Habitaciones | numero | - | Cantidad de dormitorios |
| 3 | Baños | numero | - | Cantidad de baños |
| 4 | Ambientes | numero | - | Cantidad total de ambientes |
| 5 | Año de construcción | numero | - | Año en que se construyó la propiedad |
| 7 | Orientación | texto | - | Orientación de la propiedad |
| 8 | Estado | texto | - | Estado de conservación |

### **🏗️ Superficies Detalladas**

| ID | Nombre | Tipo | Unidad | Descripción |
|----|--------|------|--------|-------------|
| 16 | Sup cubierta | numero | m² | Superficie cubierta de la propiedad |
| 17 | Sup semicubierta | numero | m² | Superficie semicubierta de la propiedad |
| 18 | Sup Terreno | numero | m² | Superficie total del terreno |

### **🏠 Ambientes Específicos**

| ID | Nombre | Tipo | Unidad | Descripción |
|----|--------|------|--------|-------------|
| 19 | Cocina | booleano | - | Posee cocina |
| 20 | Comedor | booleano | - | Posee comedor |

### **🚗 Estacionamiento**

| ID | Nombre | Tipo | Unidad | Descripción |
|----|--------|------|--------|-------------|
| 21 | Cochera | booleano | - | Posee cochera o garage |

### **🏢 Construcción**

| ID | Nombre | Tipo | Unidad | Descripción |
|----|--------|------|--------|-------------|
| 22 | Plantas | numero | - | Cantidad de plantas o pisos |

### **🌿 Exteriores y Recreación**

| ID | Nombre | Tipo | Unidad | Descripción |
|----|--------|------|--------|-------------|
| 11 | Balcón | booleano | - | Posee balcón o terraza |
| 12 | Jardín | booleano | - | Posee jardín |
| 13 | Piscina | booleano | - | Posee piscina |
| 23 | Terraza | booleano | - | Posee terraza |
| 24 | Parrilla | booleano | - | Posee parrilla |

### **🏔️ Vistas**

| ID | Nombre | Tipo | Unidad | Descripción |
|----|--------|------|--------|-------------|
| 25 | Vista a la sierra | booleano | - | Posee vista a la sierra |
| 26 | Vista al valle | booleano | - | Posee vista al valle |

### **⚡ Servicios Básicos**

| ID | Nombre | Tipo | Unidad | Descripción |
|----|--------|------|--------|-------------|
| 28 | Agua corriente | booleano | - | Posee agua corriente |
| 29 | Electricidad | booleano | - | Posee electricidad |
| 30 | Alumbrado publico | booleano | - | Posee alumbrado público |
| 31 | Gas Natural | booleano | - | Posee gas natural |
| 32 | Gas envasado | booleano | - | Posee gas envasado |

### **🌡️ Climatización**

| ID | Nombre | Tipo | Unidad | Descripción |
|----|--------|------|--------|-------------|
| 9 | Aire acondicionado | booleano | - | Posee aire acondicionado |
| 10 | Calefacción | booleano | - | Posee calefacción |

### **🔒 Seguridad**

| ID | Nombre | Tipo | Unidad | Descripción |
|----|--------|------|--------|-------------|
| 14 | Seguridad 24hs | booleano | - | Posee seguridad las 24 horas |
| 33 | Seguridad | booleano | - | Posee seguridad |

### **🏢 Servicios del Edificio**

| ID | Nombre | Tipo | Unidad | Descripción |
|----|--------|------|--------|-------------|
| 15 | Ascensor | booleano | - | Posee ascensor |

### **💰 Gastos**

| ID | Nombre | Tipo | Unidad | Descripción |
|----|--------|------|--------|-------------|
| 34 | Expensas | numero | USD | Monto de expensas |

### **📐 Medidas del Terreno**

| ID | Nombre | Tipo | Unidad | Descripción |
|----|--------|------|--------|-------------|
| 35 | Frente | numero | m | Frente del terreno |
| 36 | Fondo | numero | m | Fondo del terreno |

### **🌳 Características del Terreno**

| ID | Nombre | Tipo | Unidad | Descripción |
|----|--------|------|--------|-------------|
| 37 | Arboleda autóctona | booleano | - | Posee arboleda autóctona |
| 38 | Desmalezado | booleano | - | Terreno desmalezado |
| 39 | Alambrado | booleano | - | Terreno alambrado |

---

## 📈 Estadísticas por Tipo

### **Numéricas (14 características):**
- Metros cuadrados, Habitaciones, Baños, Ambientes, Año de construcción
- Sup cubierta, Sup semicubierta, Sup Terreno, Plantas, Expensas, Frente, Fondo

### **Booleanas (21 características):**
- Todas las características de servicios, comodidades, vistas y seguridad

### **Texto (2 características):**
- Orientación, Estado

---

## 🎯 Casos de Uso por Tipo de Propiedad

### **🏠 Casas:**
- Todas las características básicas
- Servicios básicos (agua, electricidad, gas)
- Exteriores (jardín, terraza, parrilla)
- Vistas (sierra, valle)

### **🏢 Locales Comerciales:**
- Superficies (cubierta, semicubierta)
- Servicios básicos
- Seguridad
- Ascensor

### **🌾 Terrenos:**
- Sup Terreno, Frente, Fondo
- Servicios básicos
- Características del terreno (arboleda, desmalezado, alambrado)

### **🏡 Complejos de Cabañas:**
- Todas las características de casas
- Vistas especiales
- Servicios turísticos

### **🏭 Tinglados:**
- Superficies grandes
- Servicios industriales
- Seguridad

---

## 🔧 Cómo Usar las Características

### **En Formularios de Propiedades:**
1. Mostrar características según el tipo de propiedad
2. Agrupar por categorías (Básicas, Servicios, Exteriores, etc.)
3. Validar según el tipo (número, texto, booleano)

### **En Filtros de Búsqueda:**
1. Filtros numéricos con rangos (metros, habitaciones, precio)
2. Filtros booleanos con checkboxes (servicios, comodidades)
3. Filtros de texto con opciones predefinidas (orientación, estado)

### **En Visualización:**
1. Mostrar con unidades correctas
2. Agrupar por importancia
3. Usar iconos para características booleanas

---

## 📝 Notas Importantes

- **Flexibilidad:** Puedes agregar nuevas características sin modificar la estructura
- **Escalabilidad:** El sistema soporta miles de características
- **Mantenimiento:** Usa el campo `activo` para desactivar características sin eliminarlas
- **Orden:** Usa el campo `orden` para controlar la visualización
- **Unidades:** Siempre especifica las unidades para características numéricas
