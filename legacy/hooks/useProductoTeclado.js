import { useEffect } from 'react';

export const useProductoTeclado = (isOpen, producto, imagenActual, imagenesCargadas, onClose, cambiarImagen) => {
    // Función para manejar navegación por teclado
    const handleKeyDown = (e) => {
        if (!isOpen || !producto) return;
        
        if (e.key === 'ArrowLeft') {
            const imagenesProducto = producto.imagenes?.length > 0 
                ? producto.imagenes.map(img => {
                    if (!img.ruta) return '/placeholder-image.jpg';
                    if (img.ruta.startsWith('http')) return img.ruta;
                    if (img.ruta.startsWith('/')) return img.ruta;
                    // Si la ruta ya incluye 'uploads/', construir la URL completa
                    if (img.ruta.startsWith('uploads/')) {
                        return `${import.meta.env.VITE_API_URL || 'http://localhost/inmobiliariagenerica/api'}/${img.ruta}`;
                    }
                    // Si no, asumir que es solo el nombre del archivo
                    return `${import.meta.env.VITE_API_URL || 'http://localhost/inmobiliariagenerica/api'}/uploads/${img.ruta}`;
                }) 
                : ['/placeholder-image.jpg'];
            
            const anterior = imagenActual === 0 ? imagenesProducto.length - 1 : imagenActual - 1;
            cambiarImagen(anterior);
        } else if (e.key === 'ArrowRight') {
            const imagenesProducto = producto.imagenes?.length > 0 
                ? producto.imagenes.map(img => {
                    if (!img.ruta) return '/placeholder-image.jpg';
                    if (img.ruta.startsWith('http')) return img.ruta;
                    if (img.ruta.startsWith('/')) return img.ruta;
                    // Si la ruta ya incluye 'uploads/', construir la URL completa
                    if (img.ruta.startsWith('uploads/')) {
                        return `${import.meta.env.VITE_API_URL || 'http://localhost/inmobiliariagenerica/api'}/${img.ruta}`;
                    }
                    // Si no, asumir que es solo el nombre del archivo
                    return `${import.meta.env.VITE_API_URL || 'http://localhost/inmobiliariagenerica/api'}/uploads/${img.ruta}`;
                }) 
                : ['/placeholder-image.jpg'];
            
            const siguiente = (imagenActual + 1) % imagenesProducto.length;
            cambiarImagen(siguiente);
        } else if (e.key === 'Escape') {
            onClose();
        }
    };

    useEffect(() => {
        if (isOpen) {
            document.addEventListener('keydown', handleKeyDown);
            return () => document.removeEventListener('keydown', handleKeyDown);
        }
    }, [isOpen, imagenActual, imagenesCargadas, onClose, cambiarImagen]);
}; 