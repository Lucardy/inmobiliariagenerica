import React, { useEffect, useRef, useState } from 'react';
import { bannersService } from '../../../services/api';
import './Carousel.css';
import fallback1 from '../../../assets/portada1.JPG';
import fallback2 from '../../../assets/portada2.jpg';

const AUTO_INTERVAL_MS = 5000;

const Carousel = () => {
  const [banners, setBanners] = useState([]);
  const [current, setCurrent] = useState(0);
  const intervalRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const res = await bannersService.listar(false);
        const data = (res.data?.data || []).slice(0, 6);
        if (data.length > 0) {
          setBanners(data);
        } else {
          setBanners([
            { id: 'f1', imagen: fallback1, titulo: 'Promociones', descripcion: '' },
            { id: 'f2', imagen: fallback2, titulo: 'Novedades', descripcion: '' }
          ]);
        }
      } catch (e) {
        setBanners([
          { id: 'f1', imagen: fallback1, titulo: 'Promociones', descripcion: '' },
          { id: 'f2', imagen: fallback2, titulo: 'Novedades', descripcion: '' }
        ]);
      }
    };
    fetchBanners();
  }, []);

  const total = banners.length;

  const next = () => setCurrent((prev) => (prev + 1) % Math.max(total || 1, 1));
  const prev = () => setCurrent((prev) => (prev - 1 + Math.max(total || 1, 1)) % Math.max(total || 1, 1));

  useEffect(() => {
    if (total <= 1 || isHovering) return;
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      next();
    }, AUTO_INTERVAL_MS);
    return () => clearInterval(intervalRef.current);
  }, [total, isHovering]);

  if (!total) return null;

  return (
    <div className="banner-carousel" aria-roledescription="carousel" onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
      <button className="nav prev" onClick={prev} aria-label="Anterior">‹</button>
      <div className="slides">
        {banners.map((b, idx) => {
          const isActive = idx === current;
          const isAbsolute = typeof b.imagen === 'string' && (b.imagen.startsWith('http') || b.imagen.startsWith('data:'));
          const isLocalImport = typeof b.imagen !== 'string' || b.imagen.includes('/assets/');
          const imgUrl = isAbsolute || isLocalImport
            ? b.imagen
            : `${import.meta.env.VITE_API_URL || 'http://localhost/inmobiliariagenerica/api'}/${b.imagen}`;
          const content = (
            <OptimizedImage
              src={b.imagen}
              alt={b.titulo || `Banner ${idx + 1}`}
              className="slide-image"
              type="banners"
              lazy={idx !== 0}
              placeholder="banner"
              aspectRatio="21/9"
            />
          );
          return (
            <div key={b.id || idx} className={`slide ${isActive ? 'active' : ''}`} role="group" aria-roledescription="slide" aria-label={`${idx + 1} de ${total}`}>
              {b.url ? (
                <a href={b.url} target="_blank" rel="noreferrer noopener">
                  {content}
                </a>
              ) : content}
              {(b.titulo || b.descripcion) && (
                <div className="caption">
                  {b.titulo && <h3>{b.titulo}</h3>}
                  {b.descripcion && <p>{b.descripcion}</p>}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <button className="nav next" onClick={next} aria-label="Siguiente">›</button>
      <div className="dots" role="tablist" aria-label="Indicadores de banners">
        {banners.map((_, idx) => (
          <button 
            key={idx} 
            role="tab" 
            aria-selected={idx === current} 
            aria-label={`Ir al banner ${idx + 1}`}
            className={`dot ${idx === current ? 'active' : ''}`} 
            onClick={() => setCurrent(idx)} 
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;


