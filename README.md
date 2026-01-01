# Inmobiliaria Genérica

Una aplicación web completa para gestión de propiedades inmobiliarias desarrollada con React y PHP.

## 📁 Estructura del Proyecto

```
inmobiliariagenerica/
├── api/                    # Backend PHP
│   ├── config/            # Configuración
│   ├── controllers/       # Controladores
│   ├── database/          # Scripts de base de datos
│   ├── endpoints/         # Endpoints de la API
│   ├── models/            # Modelos de datos
│   ├── uploads/           # Archivos subidos
│   └── utils/             # Utilidades
├── public/                # Archivos públicos
├── src/                   # Frontend React
│   ├── Components/        # Componentes reutilizables
│   ├── Pages/            # Páginas principales
│   ├── context/          # Contextos de React
│   ├── hooks/            # Hooks personalizados
│   └── services/         # Servicios de API
└── package.json          # Dependencias de Node.js
```

## 🚀 Instalación

### Prerrequisitos

- Node.js (v16 o superior)
- PHP (v8.0 o superior)
- MySQL/MariaDB
- XAMPP (recomendado para desarrollo local)

### Configuración del Backend

1. **Copiar la carpeta API a XAMPP:**
   ```bash
   # Copiar la carpeta api a C:\xampp\htdocs\inmobiliariagenerica\
   ```

2. **Configurar la base de datos:**
   - Crear una base de datos llamada `inmobiliariagenerica`
   - Importar los archivos SQL desde `api/database/`

3. **Configurar variables de entorno:**
   - Copiar `env.example` a `.env` en la raíz del proyecto
   - Ajustar las configuraciones según tu entorno

### Configuración del Frontend

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Configurar variables de entorno:**
   ```env
   VITE_API_URL=http://localhost/inmobiliariagenerica/api
   VITE_BASENAME=/inmobiliariagenerica
   ```

3. **Ejecutar en desarrollo:**
   ```bash
   npm run dev
   ```

## ⚙️ Configuración de Variables de Entorno

### Frontend (.env)
```env
VITE_API_URL=http://localhost/inmobiliariagenerica/api
VITE_BASENAME=/inmobiliariagenerica
```

### Backend (.env en la carpeta api)
```env
BASE_URL=http://localhost/inmobiliariagenerica
API_URL=http://localhost/inmobiliariagenerica/api
ALLOWED_ORIGINS=http://localhost:5173,http://localhost/inmobiliariagenerica

DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=
DB_NAME=inmobiliariagenerica
DB_CHARSET=utf8mb4

JWT_SECRET=tu_clave_secreta_muy_segura_aqui
JWT_EXPIRATION=604800
JWT_ALGORITHM=HS256
```

## 🗄️ Base de Datos

### Estructura Principal
- **usuarios**: Gestión de usuarios y autenticación
- **productos**: Catálogo de propiedades
- **categorias**: Categorías de propiedades
- **stock**: Gestión de inventario
- **talles**: Configuración de talles/tamaños
- **banners**: Gestión de banners promocionales

### Usuarios de Prueba
- **Admin**: `admin@tiendadeprueba.com` / `password123`
- **Vendedor**: `vendedor@tiendadeprueba.com` / `password123`
- **Cliente**: `cliente@tiendadeprueba.com` / `password123`

## 🔧 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Iniciar servidor de desarrollo
npm run build        # Construir para producción
npm run preview      # Vista previa de la build

# Linting
npm run lint         # Ejecutar ESLint
npm run lint:fix     # Corregir errores de linting automáticamente
```

## 🌐 URLs de Acceso

- **Frontend**: `http://localhost:5173`
- **Backend**: `http://localhost/inmobiliariagenerica/api`

## 📱 Características Principales

### Para Clientes
- ✅ Catálogo de propiedades con filtros
- ✅ Detalles completos de cada propiedad
- ✅ Carrito de compras
- ✅ Sistema de autenticación
- ✅ Gestión de perfil de usuario

### Para Administradores
- ✅ Panel de administración completo
- ✅ Gestión de productos/propiedades
- ✅ Gestión de categorías
- ✅ Control de stock
- ✅ Gestión de banners
- ✅ Sistema de usuarios y roles

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React 18** - Biblioteca de UI
- **React Router** - Enrutamiento
- **Vite** - Build tool y dev server
- **CSS Modules** - Estilos modulares
- **React Icons** - Iconografía

### Backend
- **PHP 8+** - Lenguaje del servidor
- **MySQL/MariaDB** - Base de datos
- **JWT** - Autenticación
- **REST API** - Arquitectura de API

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📞 Soporte

Para soporte técnico o consultas, contacta a través de:
- Email: soporte@inmobiliariagenerica.com
- WhatsApp: +54 9 11 1234-5678
