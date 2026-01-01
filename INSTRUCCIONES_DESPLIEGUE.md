# 📋 Instrucciones para Despliegue en Producción

## ✅ Configuración Completada

Tu aplicación ya está configurada para funcionar tanto en **desarrollo local** como en **producción**. 

## 🚀 Pasos para Subir a Producción

### 1. **Archivos de Configuración**
- ✅ `env.production.example` - Configurado con los datos de tu hosting
- ✅ `api/config/config.php` - Configuración dinámica para ambos entornos
- ✅ `api/config/cors.php` - CORS configurado para local y producción
- ✅ `api/config/production.php` - Configuración específica de producción

### 2. **Subir Archivos al Hosting**

#### Frontend (React):
1. Ejecuta `npm run build` en tu proyecto local
2. Sube el contenido de la carpeta `dist/` a la raíz de tu hosting
3. Copia el contenido de `env.production.example` a un archivo `.env` en la raíz del proyecto

#### Backend (API):
1. Copia toda la carpeta `api/` a tu hosting
2. Asegúrate de que el archivo `.env` esté en la raíz del proyecto con el contenido de `env.production.example`

### 3. **Configuración de Variables de Entorno**

Crea un archivo `.env` en la raíz de tu proyecto con este contenido:

```env
# Variables de entorno para el frontend (Vite) - PRODUCCIÓN
VITE_API_URL=https://inmobiliariacip.com/api
VITE_BASENAME=/
VITE_APP_TITLE=Inmobiliaria CIP
VITE_APP_ENV=production
VITE_APP_DEBUG=false

# Variables de entorno para el backend (PHP) - PRODUCCIÓN
ENVIRONMENT=production
DEBUG=false
TIMEZONE=America/Argentina/Buenos_Aires

BASE_URL=https://inmobiliariacip.com
API_URL=https://inmobiliariacip.com/api
ALLOWED_ORIGINS=https://inmobiliariacip.com,https://www.inmobiliariacip.com

# Configuración de la base de datos - PRODUCCIÓN
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=u239851822_lucardy13
DB_PASSWORD=u*EKpHW/S0
DB_NAME=u239851822_cip
DB_CHARSET=utf8mb4

# Configuración de JWT - PRODUCCIÓN
JWT_SECRET=clave_secreta_produccion_muy_segura_inmobiliaria_cip_2024
JWT_EXPIRATION=604800
JWT_ALGORITHM=HS256
```

### 4. **Verificación**

Una vez subido, puedes verificar que todo funcione visitando:
- `https://inmobiliariacip.com/api/check_environment.php` - Para verificar la configuración
- `https://inmobiliariacip.com` - Tu sitio web

## 🔧 Características Implementadas

- ✅ **Sin .htaccess**: Eliminamos el archivo problemático
- ✅ **CORS dinámico**: Se adapta automáticamente al entorno
- ✅ **Configuración dual**: Funciona en local y producción
- ✅ **Detección automática**: Detecta el entorno automáticamente
- ✅ **Headers de seguridad**: Configurados para producción
- ✅ **Manejo de errores**: Configurado para producción

## 🐛 Solución de Problemas

### Si tienes errores CORS:
1. Verifica que el archivo `.env` esté en la raíz del proyecto
2. Asegúrate de que las variables `ALLOWED_ORIGINS` incluyan tu dominio
3. Verifica que el archivo `api/config/cors.php` esté presente

### Si tienes errores 500:
1. Verifica los logs de error en `api/logs/error.log`
2. Asegúrate de que las credenciales de la base de datos sean correctas
3. Verifica que el archivo `.env` tenga los valores correctos

## 📝 Notas Importantes

- **NO** uses archivos `.htaccess` - pueden causar conflictos
- La configuración se adapta automáticamente al entorno
- Los logs de error se guardan en `api/logs/error.log`
- La aplicación detecta automáticamente si está en producción o desarrollo

¡Tu aplicación está lista para producción! 🎉
