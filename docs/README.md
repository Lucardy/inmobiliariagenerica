# 📚 Documentación del Proyecto - Inmobiliaria Genérica

## 📋 Índice

- [🏠 Inicio](./README.md)
- [🗄️ Base de Datos](./database/README.md)
- [🔧 API](./api/README.md)
- [⚛️ Frontend](./frontend/README.md)
- [🚀 Despliegue](./deployment/README.md)

## 🎯 Descripción General

Sistema web completo para gestión inmobiliaria desarrollado con React 19 (Frontend) y PHP 8+ (Backend).

### 🏗️ Arquitectura

```
inmobiliariagenerica/
├── src/                    # Frontend React
│   ├── Components/         # Componentes reutilizables
│   ├── Pages/             # Páginas principales
│   ├── context/           # Contextos de React
│   ├── services/          # Servicios de API
│   ├── constants/         # Constantes del sistema
│   └── hooks/             # Hooks personalizados
├── api/                   # Backend PHP
│   ├── endpoints/         # Endpoints de la API
│   ├── models/           # Modelos de datos
│   ├── controllers/      # Controladores
│   └── database/         # Scripts de base de datos
└── docs/                 # Documentación
```

### 🛠️ Tecnologías

#### Frontend
- **React 19** - Framework principal
- **Vite** - Build tool y dev server
- **React Router 7** - Enrutamiento
- **React Query** - Gestión de estado del servidor
- **Axios** - Cliente HTTP
- **React Icons** - Iconografía

#### Backend
- **PHP 8+** - Lenguaje del servidor
- **MySQL/MariaDB** - Base de datos
- **PDO** - Acceso a base de datos
- **JWT** - Autenticación

### 📦 Características Principales

- ✅ **Gestión de Propiedades** - CRUD completo
- ✅ **Sistema de Filtros** - Búsqueda avanzada
- ✅ **Gestión de Ubicaciones** - Jerarquía provincial/ciudad/barrio
- ✅ **Sistema de Imágenes** - Upload y gestión
- ✅ **Autenticación JWT** - Seguridad
- ✅ **Responsive Design** - Móvil y desktop
- ✅ **Paginación** - Navegación eficiente
- ✅ **Favoritos** - Sistema de guardado
- ✅ **Estadísticas** - Seguimiento de visitas

### 🚀 Inicio Rápido

1. **Clonar el repositorio**
   ```bash
   git clone [url-del-repositorio]
   cd inmobiliariagenerica
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   ```bash
   cp env.example .env
   # Editar .env con tus configuraciones
   ```

4. **Configurar base de datos**
   ```bash
   # Importar schema_inmobiliaria.sql en tu MySQL
   ```

5. **Iniciar desarrollo**
   ```bash
   npm run dev
   ```

### 📁 Estructura de Archivos

#### Frontend (`src/`)
- `Components/` - Componentes reutilizables
- `Pages/` - Páginas principales
- `context/` - Contextos de React
- `services/` - Servicios de API
- `constants/` - Constantes del sistema
- `hooks/` - Hooks personalizados

#### Backend (`api/`)
- `endpoints/` - Endpoints de la API
- `models/` - Modelos de datos
- `controllers/` - Controladores
- `database/` - Scripts de base de datos
- `utils/` - Utilidades

### 🔧 Scripts Disponibles

```bash
npm run dev          # Desarrollo
npm run build        # Build de producción
npm run preview      # Preview del build
npm run lint         # Linting
npm run lint:fix     # Linting con auto-fix
```

### 📖 Documentación Detallada

- [📊 Base de Datos](./database/README.md) - Esquema y estructura
- [🔌 API](./api/README.md) - Endpoints y servicios
- [⚛️ Frontend](./frontend/README.md) - Componentes y arquitectura
- [🚀 Despliegue](./deployment/README.md) - Guías de despliegue

### 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

### 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

---

**Desarrollado con ❤️ para la gestión inmobiliaria moderna**
