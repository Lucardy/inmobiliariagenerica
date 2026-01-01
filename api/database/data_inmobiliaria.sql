USE inmobiliariagenerica;

-- Insertar roles
INSERT INTO roles (nombre, descripcion) VALUES
('admin', 'Administrador del sistema'),
('agente', 'Agente inmobiliario'),
('cliente', 'Cliente final');

-- Insertar usuarios iniciales
INSERT INTO usuarios (nombre, apellido, email, password, rol_id, telefono) VALUES
('Admin', 'Sistema', 'admin@tiendadeprueba.com', '$2y$10$6cstSxY9hkGNVZGNp8GJrOrnUTWtIukAel4xhJdpxC9EEamS/xiGG', 1, '+54 11 1234-5678'),
('Juan', 'Agente', 'agente@inmobiliaria.com', '$2y$10$6cstSxY9hkGNVZGNp8GJrOrnUTWtIukAel4xhJdpxC9EEamS/xiGG', 2, '+54 11 2345-6789'),
('Maria', 'Cliente', 'cliente@inmobiliaria.com', '$2y$10$6cstSxY9hkGNVZGNp8GJrOrnUTWtIukAel4xhJdpxC9EEamS/xiGG', 3, '+54 11 3456-7890');

-- Insertar tipos de propiedad
INSERT INTO tipos_propiedad (nombre, descripcion, icono, orden) VALUES
('Casas', 'Casas unifamiliares y residenciales', 'home', 1),
('Terrenos', 'Lotes, terrenos y parcelas', 'landscape', 2),
('Locales Comerciales', 'Locales comerciales y espacios de negocio', 'store', 3),
('Complejos de Cabañas', 'Complejos turísticos y cabañas', 'cabin', 4),
('Campos', 'Campos agrícolas y ganaderos', 'agriculture', 5),
('Fracciones', 'Fracciones y lotes urbanos', 'grid', 6),
('Tinglados', 'Tinglados y galpones industriales', 'warehouse', 7),
('Fondos de Comercio', 'Fondos de comercio y negocios', 'business', 8);

-- Insertar características comunes
INSERT INTO caracteristicas (nombre, tipo, unidad, descripcion, orden) VALUES
('Metros cuadrados', 'numero', 'm²', 'Superficie total de la propiedad', 1),
('Habitaciones', 'numero', '', 'Cantidad de dormitorios', 2),
('Banos', 'numero', '', 'Cantidad de baños', 3),
('Ambientes', 'numero', '', 'Cantidad total de ambientes', 4),
('Ano de construccion', 'numero', '', 'Año en que se construyó la propiedad', 5),
('Orientacion', 'texto', '', 'Orientación de la propiedad', 7),
('Estado', 'texto', '', 'Estado de conservación', 8),
('Aire acondicionado', 'booleano', '', 'Posee aire acondicionado', 9),
('Calefaccion', 'booleano', '', 'Posee calefacción', 10),
('Balcon', 'booleano', '', 'Posee balcón o terraza', 11),
('Jardin', 'booleano', '', 'Posee jardín', 12),
('Piscina', 'booleano', '', 'Posee piscina', 13),
('Seguridad 24hs', 'booleano', '', 'Posee seguridad las 24 horas', 14),
('Ascensor', 'booleano', '', 'Posee ascensor', 15);

-- Insertar propiedades de ejemplo
INSERT INTO propiedades (titulo, descripcion, tipo_propiedad_id, precio, moneda, operacion, direccion, barrio, ciudad, provincia, metros_cuadrados, habitaciones, banos, ambientes, ano_construccion, destacada) VALUES
('Hermosa casa en Palermo', 'Casa moderna con jardin y piscina en el corazon de Palermo', 1, 250000, 'USD', 'venta', 'Av. Santa Fe 1234', 'Palermo', 'Buenos Aires', 'CABA', 180.50, 3, 2, 6, 2015, TRUE),
('Local comercial en Microcentro', 'Local comercial con excelente ubicacion y alto transito', 3, 180000, 'USD', 'venta', 'Florida 789', 'Microcentro', 'Buenos Aires', 'CABA', 120.00, 0, 1, 2, 2010, FALSE),
('Terreno en Nordelta', 'Terreno de 500m² en barrio cerrado con todos los servicios', 2, 95000, 'USD', 'venta', 'Av. de los Lagos 456', 'Nordelta', 'Tigre', 'Buenos Aires', 500.00, 0, 0, 0, NULL, TRUE),
('Complejo de cabañas en la montaña', 'Complejo turístico con 6 cabañas en las sierras', 4, 450000, 'USD', 'venta', 'Ruta 5 Km 25', 'Sierras', 'Villa General Belgrano', 'Córdoba', 800.00, 0, 0, 0, 2020, TRUE),
('Campo agrícola en la pampa', 'Campo de 100 hectáreas para agricultura', 5, 1200000, 'USD', 'venta', 'Ruta 7 Km 150', 'Pampa', 'Chivilcoy', 'Buenos Aires', 1000000.00, 0, 0, 0, NULL, FALSE);

-- Insertar características para las propiedades
INSERT INTO propiedad_caracteristicas (propiedad_id, caracteristica_id, valor) VALUES
(1, 1, '180.50'),
(1, 2, '3'),
(1, 3, '2'),
(1, 4, '6'),
(1, 5, '2015'),
(1, 9, '1'),
(1, 10, '1'),
(1, 12, '1'),
(1, 13, '1'),
(2, 1, '120.00'),
(2, 3, '1'),
(2, 4, '2'),
(2, 5, '2010'),
(3, 1, '500.00'),
(4, 1, '800.00'),
(5, 1, '1000000.00');

-- Insertar banners de ejemplo
INSERT INTO banners (titulo, descripcion, imagen, enlace, orden, activo) VALUES
('Propiedades Destacadas', 'Encuentra las mejores propiedades en Buenos Aires', 'banner1.jpg', '/propiedades', 1, TRUE),
('Alquiler Temporario', 'Alquileres por temporada en las mejores ubicaciones', 'banner2.jpg', '/alquileres', 2, TRUE),
('Inversion Segura', 'Invierte en propiedades con excelente rentabilidad', 'banner3.jpg', '/inversion', 3, TRUE);
