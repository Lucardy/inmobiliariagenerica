-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 11-09-2025 a las 22:58:32
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `inmobiliariagenerica`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `banners`
--

CREATE TABLE `banners` (
  `id` int(11) NOT NULL,
  `titulo` varchar(150) DEFAULT NULL,
  `descripcion` varchar(255) DEFAULT NULL,
  `imagen` varchar(255) NOT NULL,
  `url` varchar(255) DEFAULT NULL,
  `orden` int(11) DEFAULT 0,
  `activo` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `banners`
--

INSERT INTO `banners` (`id`, `titulo`, `descripcion`, `imagen`, `url`, `orden`, `activo`, `created_at`, `updated_at`) VALUES
(3, NULL, NULL, 'uploads/6897c84cafe8b_1754777676.jpeg', NULL, 2, 1, '2025-08-09 22:14:36', '2025-08-10 15:26:29'),
(4, NULL, NULL, 'uploads/banners/68aa45f9921c3_1755989497.png', NULL, 1, 1, '2025-08-23 22:51:38', '2025-08-23 22:51:38');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `caracteristicas`
--

CREATE TABLE `caracteristicas` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `tipo` enum('numero','texto','booleano') NOT NULL DEFAULT 'texto',
  `unidad` varchar(20) DEFAULT NULL,
  `descripcion` text DEFAULT NULL,
  `activo` tinyint(1) DEFAULT 1,
  `orden` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `caracteristicas`
--

INSERT INTO `caracteristicas` (`id`, `nombre`, `tipo`, `unidad`, `descripcion`, `activo`, `orden`, `created_at`, `updated_at`) VALUES
(7, 'Orientacion', 'texto', '', 'Orientaci├│n de la propiedad', 1, 7, '2025-08-23 23:11:19', '2025-08-23 23:11:19'),
(8, 'Estado', 'texto', '', 'Estado de conservaci├│n', 1, 8, '2025-08-23 23:11:19', '2025-08-23 23:11:19'),
(9, 'Aire acondicionado', 'booleano', '', 'Posee aire acondicionado', 1, 9, '2025-08-23 23:11:19', '2025-08-23 23:11:19'),
(10, 'Calefaccion', 'booleano', '', 'Posee calefacci├│n', 1, 10, '2025-08-23 23:11:19', '2025-08-23 23:11:19'),
(11, 'Balcon', 'booleano', '', 'Posee balc├│n o terraza', 1, 11, '2025-08-23 23:11:19', '2025-08-23 23:11:19'),
(12, 'Jardin', 'booleano', '', 'Posee jard├¡n', 1, 12, '2025-08-23 23:11:19', '2025-08-23 23:11:19'),
(13, 'Piscina', 'booleano', '', 'Posee piscina', 1, 13, '2025-08-23 23:11:19', '2025-08-23 23:11:19'),
(14, 'Seguridad 24hs', 'booleano', '', 'Posee seguridad las 24 horas', 1, 14, '2025-08-23 23:11:19', '2025-08-23 23:11:19'),
(15, 'Ascensor', 'booleano', '', 'Posee ascensor', 1, 15, '2025-08-23 23:11:19', '2025-08-23 23:11:19'),
(16, 'Código de Referencia', 'texto', '', 'Código único de referencia para identificar la propiedad', 1, 16, '2025-08-24 21:39:52', '2025-08-24 21:39:52'),
(17, 'Sup cubierta', 'numero', 'm²', 'Superficie cubierta de la propiedad', 1, 17, '2025-09-01 03:21:43', '2025-09-01 03:21:43'),
(18, 'Sup semicubierta', 'numero', 'm²', 'Superficie semicubierta de la propiedad', 1, 18, '2025-09-01 03:21:43', '2025-09-01 03:21:43'),
(19, 'Sup Terreno', 'numero', 'm²', 'Superficie total del terreno', 1, 19, '2025-09-01 03:21:43', '2025-09-01 03:21:43'),
(20, 'Cocina', 'booleano', '', 'Posee cocina', 1, 20, '2025-09-01 03:21:43', '2025-09-01 03:21:43'),
(21, 'Comedor', 'booleano', '', 'Posee comedor', 1, 21, '2025-09-01 03:21:43', '2025-09-01 03:21:43'),
(22, 'Cochera', 'booleano', '', 'Posee cochera o garage', 1, 22, '2025-09-01 03:21:43', '2025-09-01 03:21:43'),
(23, 'Plantas', 'numero', '', 'Cantidad de plantas o pisos', 1, 23, '2025-09-01 03:21:43', '2025-09-01 03:21:43'),
(24, 'Terraza', 'booleano', '', 'Posee terraza', 1, 24, '2025-09-01 03:21:43', '2025-09-01 03:21:43'),
(25, 'Parrilla', 'booleano', '', 'Posee parrilla', 1, 25, '2025-09-01 03:21:43', '2025-09-01 03:21:43'),
(26, 'Vista a la sierra', 'booleano', '', 'Posee vista a la sierra', 1, 26, '2025-09-01 03:21:43', '2025-09-01 03:21:43'),
(27, 'Vista al valle', 'booleano', '', 'Posee vista al valle', 1, 27, '2025-09-01 03:21:43', '2025-09-01 03:21:43'),
(28, 'Agua corriente', 'booleano', '', 'Posee agua corriente', 1, 28, '2025-09-01 03:21:43', '2025-09-01 03:21:43'),
(29, 'Electricidad', 'booleano', '', 'Posee electricidad', 1, 29, '2025-09-01 03:21:43', '2025-09-01 03:21:43'),
(30, 'Luz eléctrica', 'booleano', '', 'Posee luz eléctrica', 1, 30, '2025-09-01 03:21:43', '2025-09-01 03:21:43'),
(31, 'Alumbrado publico', 'booleano', '', 'Posee alumbrado público', 1, 31, '2025-09-01 03:21:43', '2025-09-01 03:21:43'),
(32, 'Gas Natural', 'booleano', '', 'Posee gas natural', 1, 32, '2025-09-01 03:21:43', '2025-09-01 03:21:43'),
(33, 'Gas envasado', 'booleano', '', 'Posee gas envasado', 1, 33, '2025-09-01 03:21:43', '2025-09-01 03:21:43'),
(34, 'Seguridad', 'booleano', '', 'Posee seguridad', 1, 34, '2025-09-01 03:21:43', '2025-09-01 03:21:43'),
(36, 'Frente', 'numero', 'm', 'Frente del terreno', 1, 36, '2025-09-01 03:21:43', '2025-09-01 03:21:43'),
(37, 'Fondo', 'numero', 'm', 'Fondo del terreno', 1, 37, '2025-09-01 03:21:43', '2025-09-01 03:21:43'),
(38, 'Arboleda autóctona', 'booleano', '', 'Posee arboleda autóctona', 1, 38, '2025-09-01 03:21:43', '2025-09-01 03:21:43'),
(39, 'Desmalezado', 'booleano', '', 'Terreno desmalezado', 1, 39, '2025-09-01 03:21:43', '2025-09-01 03:21:43'),
(40, 'Alambrado', 'booleano', '', 'Terreno alambrado', 1, 40, '2025-09-01 03:21:43', '2025-09-01 03:21:43');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `configuracion_sistema`
--

CREATE TABLE `configuracion_sistema` (
  `id` int(11) NOT NULL,
  `clave` varchar(100) NOT NULL,
  `valor` text NOT NULL,
  `descripcion` text DEFAULT NULL,
  `tipo` enum('texto','numero','booleano','json') DEFAULT 'texto',
  `activo` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `configuracion_sistema`
--

INSERT INTO `configuracion_sistema` (`id`, `clave`, `valor`, `descripcion`, `tipo`, `activo`, `created_at`, `updated_at`) VALUES
(1, 'moneda_principal', 'USD', 'Moneda principal del sistema', 'texto', 1, '2025-08-28 17:00:42', '2025-08-28 17:00:42'),
(2, 'monedas_aceptadas', '[\"USD\", \"ARS\", \"EUR\"]', 'Monedas aceptadas en el sistema', 'json', 1, '2025-08-28 17:00:42', '2025-08-28 17:00:42'),
(3, 'propiedades_por_pagina', '12', 'Número de propiedades por página', 'numero', 1, '2025-08-28 17:00:42', '2025-08-28 17:00:42'),
(4, 'dias_destacada', '30', 'Días que permanece destacada una propiedad', 'numero', 1, '2025-08-28 17:00:42', '2025-08-28 17:00:42'),
(5, 'contacto_whatsapp', '+54 11 1234-5678', 'WhatsApp de contacto', 'texto', 1, '2025-08-28 17:00:42', '2025-08-28 17:00:42'),
(6, 'contacto_email', 'info@inmobiliaria.com', 'Email de contacto principal', 'texto', 1, '2025-08-28 17:00:42', '2025-08-28 17:00:42'),
(7, 'mostrar_precios', 'true', 'Mostrar precios en el sitio público', 'booleano', 1, '2025-08-28 17:00:42', '2025-08-28 17:00:42'),
(8, 'requerir_registro_contacto', 'false', 'Requerir registro para contactar', 'booleano', 1, '2025-08-28 17:00:42', '2025-08-28 17:00:42');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `contactos`
--

CREATE TABLE `contactos` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `email` varchar(255) NOT NULL,
  `telefono` varchar(20) DEFAULT NULL,
  `mensaje` text NOT NULL,
  `propiedad_id` int(11) DEFAULT NULL,
  `estado` enum('nuevo','leido','respondido','archivado') DEFAULT 'nuevo',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `favoritos`
--

CREATE TABLE `favoritos` (
  `id` int(11) NOT NULL,
  `usuario_id` int(11) NOT NULL,
  `propiedad_id` int(11) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `historial_precios`
--

CREATE TABLE `historial_precios` (
  `id` int(11) NOT NULL,
  `propiedad_id` int(11) NOT NULL,
  `precio_anterior` decimal(15,2) NOT NULL,
  `precio_nuevo` decimal(15,2) NOT NULL,
  `fecha_cambio` timestamp NOT NULL DEFAULT current_timestamp(),
  `motivo_cambio` varchar(255) DEFAULT NULL,
  `usuario_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `imagenes_propiedades`
--

CREATE TABLE `imagenes_propiedades` (
  `id` int(11) NOT NULL,
  `propiedad_id` int(11) DEFAULT NULL,
  `ruta` varchar(255) NOT NULL,
  `tipo` varchar(100) NOT NULL DEFAULT 'image/jpeg',
  `tamanio` int(11) NOT NULL DEFAULT 0,
  `nombre_archivo` varchar(255) NOT NULL,
  `descripcion` varchar(255) DEFAULT NULL,
  `es_principal` tinyint(1) DEFAULT 0,
  `orden` int(11) DEFAULT 0,
  `activa` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `imagenes_propiedades`
--

INSERT INTO `imagenes_propiedades` (`id`, `propiedad_id`, `ruta`, `tipo`, `tamanio`, `nombre_archivo`, `descripcion`, `es_principal`, `orden`, `activa`, `created_at`) VALUES
(96, NULL, 'uploads/propiedades/68b134f5bfbd7_1756443893.png', 'image/png', 546225, 'Captura de pantalla 2025-08-28 122245.png', NULL, 0, 0, 1, '2025-08-29 05:04:53'),
(101, NULL, 'uploads/propiedades/68bb534db240a_1757107021.png', 'image/png', 0, 'test_image.png', NULL, 0, 0, 1, '2025-09-05 21:17:01'),
(102, NULL, 'uploads/propiedades/68bb53e692289_1757107174.png', 'image/png', 98, 'test_image.png', NULL, 0, 0, 1, '2025-09-05 21:19:34'),
(103, NULL, 'uploads/propiedades/68bb57b5bc6e1_1757108149.png', 'image/png', 35595, 'Logo_CIP_2017.png', NULL, 0, 0, 1, '2025-09-05 21:35:49'),
(104, NULL, 'uploads/propiedades/68bb57dd43a54_1757108189.png', 'image/png', 817237, 'aaaaa.png', NULL, 0, 0, 1, '2025-09-05 21:36:29'),
(105, NULL, 'uploads/propiedades/68bb5a9c39760_1757108892.png', 'image/png', 717443, 'Captura de pantalla 2025-08-28 122333.png', NULL, 0, 0, 1, '2025-09-05 21:48:12'),
(106, NULL, 'uploads/propiedades/68bb5bc216a23_1757109186.png', 'image/png', 527799, 'Captura de pantalla 2025-08-28 122307.png', NULL, 0, 0, 1, '2025-09-05 21:53:06'),
(107, NULL, 'uploads/propiedades/68bb785c9f739_1757116508.png', 'image/png', 527799, 'Captura de pantalla 2025-08-28 122307.png', NULL, 0, 0, 1, '2025-09-05 23:55:08'),
(108, NULL, 'uploads/propiedades/68bb799b6f762_1757116827.png', 'image/png', 527799, 'Captura de pantalla 2025-08-28 122307.png', NULL, 0, 0, 1, '2025-09-06 00:00:27'),
(109, NULL, 'uploads/propiedades/68bb7db0e508d_1757117872.png', 'image/png', 717443, 'Captura de pantalla 2025-08-28 122333.png', NULL, 0, 0, 1, '2025-09-06 00:17:52'),
(110, NULL, 'uploads/propiedades/68bb7e1785d38_1757117975.png', 'image/png', 717443, 'Captura de pantalla 2025-08-28 122333.png', NULL, 0, 0, 1, '2025-09-06 00:19:35'),
(111, NULL, 'uploads/propiedades/68bb90e77c003_1757122791.png', 'image/png', 527799, 'Captura de pantalla 2025-08-28 122307.png', NULL, 0, 0, 1, '2025-09-06 01:39:51'),
(112, NULL, 'uploads/propiedades/68bbb9aa48b67_1757133226.png', 'image/png', 527799, 'Captura de pantalla 2025-08-28 122307.png', NULL, 0, 0, 1, '2025-09-06 04:33:46'),
(120, NULL, 'uploads/propiedades/68bbd2cc420ae_1757139660.png', 'image/png', 717443, 'Captura de pantalla 2025-08-28 122333.png', NULL, 0, 0, 0, '2025-09-06 06:21:00'),
(121, NULL, 'uploads/propiedades/68bbd2ea170b6_1757139690.png', 'image/png', 546225, 'Captura de pantalla 2025-08-28 122245.png', NULL, 0, 0, 0, '2025-09-06 06:21:30'),
(126, NULL, 'uploads/propiedades/68bc6a2a22496_1757178410.png', 'image/png', 717443, 'Captura de pantalla 2025-08-28 122333.png', NULL, 0, 0, 1, '2025-09-06 17:06:50'),
(131, NULL, 'uploads/propiedades/68bc750f0e4fe_1757181199.png', 'image/png', 546225, 'Captura de pantalla 2025-08-28 122245.png', NULL, 0, 0, 1, '2025-09-06 17:53:19'),
(132, NULL, 'uploads/propiedades/68bc7faa30781_1757183914.png', 'image/png', 717443, 'Captura de pantalla 2025-08-28 122333.png', NULL, 0, 0, 1, '2025-09-06 18:38:34'),
(133, NULL, 'uploads/propiedades/68bc8920cf8e7_1757186336.png', 'image/png', 546225, 'Captura de pantalla 2025-08-28 122245.png', NULL, 0, 0, 0, '2025-09-06 19:18:56'),
(137, NULL, 'uploads/propiedades/68bcc3866b646_1757201286.png', 'image/png', 717443, 'Captura de pantalla 2025-08-28 122333.png', NULL, 0, 0, 0, '2025-09-06 23:28:06'),
(140, 71, 'uploads/propiedades/68bde1fc08562_1757274620.png', 'image/png', 546225, 'Captura de pantalla 2025-08-28 122245.png', NULL, 0, 0, 1, '2025-09-07 19:50:20'),
(141, 72, 'uploads/propiedades/68bdf43048bad_1757279280.png', 'image/png', 717443, 'Captura de pantalla 2025-08-28 122333.png', NULL, 0, 0, 1, '2025-09-07 21:08:00'),
(142, 73, 'uploads/propiedades/68bdfe7356cd9_1757281907.png', 'image/png', 527799, 'Captura de pantalla 2025-08-28 122307.png', NULL, 0, 0, 1, '2025-09-07 21:51:47');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `propiedades`
--

CREATE TABLE `propiedades` (
  `id` int(11) NOT NULL,
  `codigo_propiedad` varchar(50) DEFAULT NULL,
  `titulo` varchar(255) NOT NULL,
  `descripcion` text DEFAULT NULL,
  `tipo_propiedad_id` int(11) NOT NULL,
  `precio` decimal(15,2) NOT NULL,
  `precio_oferta` decimal(15,2) DEFAULT NULL,
  `expensas` decimal(10,2) DEFAULT NULL,
  `moneda` enum('USD','ARS','EUR') DEFAULT 'USD',
  `operacion` enum('venta','alquiler','temporal') DEFAULT 'venta',
  `estado` enum('disponible','reservada','vendida','alquilada') DEFAULT 'disponible',
  `direccion` text DEFAULT NULL,
  `google_maps_url` text DEFAULT NULL,
  `barrio` varchar(100) DEFAULT NULL,
  `ciudad` varchar(100) DEFAULT NULL,
  `provincia` varchar(100) DEFAULT NULL,
  `codigo_postal` varchar(20) DEFAULT NULL,
  `ubicacion_id` int(11) DEFAULT NULL,
  `ubicacion_barrio_id` int(11) DEFAULT NULL,
  `latitud` decimal(10,8) DEFAULT NULL,
  `longitud` decimal(11,8) DEFAULT NULL,
  `metros_cuadrados` decimal(8,2) DEFAULT NULL,
  `habitaciones` int(11) DEFAULT NULL,
  `banos` int(11) DEFAULT NULL,
  `ambientes` int(11) DEFAULT NULL,
  `ano_construccion` int(11) DEFAULT NULL,
  `destacada` tinyint(1) DEFAULT 0,
  `destacada_hasta` date DEFAULT NULL,
  `activa` tinyint(1) DEFAULT 1,
  `usuario_id` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `propiedades`
--

INSERT INTO `propiedades` (`id`, `codigo_propiedad`, `titulo`, `descripcion`, `tipo_propiedad_id`, `precio`, `precio_oferta`, `expensas`, `moneda`, `operacion`, `estado`, `direccion`, `google_maps_url`, `barrio`, `ciudad`, `provincia`, `codigo_postal`, `ubicacion_id`, `ubicacion_barrio_id`, `latitud`, `longitud`, `metros_cuadrados`, `habitaciones`, `banos`, `ambientes`, `ano_construccion`, `destacada`, `destacada_hasta`, `activa`, `usuario_id`, `created_at`, `updated_at`) VALUES
(71, NULL, 'test 1', 'lalala teste descripcion', 1, 400000.00, 0.00, 0.00, 'ARS', 'venta', 'disponible', 'Bicentenario 40', 'https://maps.app.goo.gl/ypvns77JijBz8k6EA', '', 'Villa Mercedes', '', '5883', 3, NULL, 99.99999999, 999.99999999, 20.00, 20, 20, 20, 2020, 1, '0000-00-00', 1, 1, '2025-09-07 19:50:21', '2025-09-07 19:50:21'),
(72, NULL, 'test 3', 'aaaaaaaaaa', 1, 123124124.00, 124123.00, 1231.00, 'ARS', 'venta', 'disponible', 'Bicentenario 40', 'https://www.google.com/maps/search/?api=1&query=Av.+de+los+Lagos+456%2C+Nordelta%2C+Tigre%2C+Buenos+Aires', 'La Florida', '', '', '5883', 11, 11, 99.99999999, 999.99999999, 123.00, 141, 12312, 12412, 2020, 1, '0000-00-00', 1, 1, '2025-09-07 21:08:01', '2025-09-07 21:08:01'),
(73, NULL, 'test 4', 'descripcion loca', 6, 12342.00, 0.00, 12.00, 'ARS', 'venta', 'disponible', 'Bicentenario 40', 'https://www.google.com/maps/search/?api=1&query=Av.+de+los+Lagos+456%2C+Nordelta%2C+Tigre%2C+Buenos+Aires', 'Jardín de San Luis', 'Villa Mercedes', '', '5883', 10, 10, 99.99999999, 999.99999999, 123.00, 123, 123, 123, 2001, 1, '0000-00-00', 1, 1, '2025-09-07 21:51:49', '2025-09-07 21:51:49');

-- --------------------------------------------------------

--
-- Estructura Stand-in para la vista `propiedades_completas`
-- (Véase abajo para la vista actual)
--
CREATE TABLE `propiedades_completas` (
);

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `propiedad_caracteristicas`
--

CREATE TABLE `propiedad_caracteristicas` (
  `id` int(11) NOT NULL,
  `propiedad_id` int(11) NOT NULL,
  `caracteristica_id` int(11) NOT NULL,
  `valor` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `propiedad_caracteristicas`
--

INSERT INTO `propiedad_caracteristicas` (`id`, `propiedad_id`, `caracteristica_id`, `valor`, `created_at`) VALUES
(375, 71, 20, '1', '2025-09-07 19:50:21'),
(376, 71, 21, '1', '2025-09-07 19:50:21'),
(377, 71, 23, '3', '2025-09-07 19:50:21'),
(378, 71, 17, '20', '2025-09-07 19:50:21'),
(379, 71, 18, '20', '2025-09-07 19:50:21'),
(380, 71, 19, '20', '2025-09-07 19:50:21'),
(381, 71, 28, '1', '2025-09-07 19:50:21'),
(382, 71, 9, '1', '2025-09-07 19:50:21'),
(383, 71, 31, '1', '2025-09-07 19:50:21'),
(384, 71, 15, '1', '2025-09-07 19:50:21'),
(385, 71, 10, '1', '2025-09-07 19:50:21'),
(386, 71, 29, '1', '2025-09-07 19:50:21'),
(387, 71, 33, '1', '2025-09-07 19:50:21'),
(388, 71, 32, '1', '2025-09-07 19:50:21'),
(389, 71, 30, '1', '2025-09-07 19:50:21'),
(390, 71, 25, '1', '2025-09-07 19:50:21'),
(391, 71, 11, '1', '2025-09-07 19:50:21'),
(392, 71, 22, '1', '2025-09-07 19:50:21'),
(393, 71, 12, '1', '2025-09-07 19:50:21'),
(394, 71, 13, '1', '2025-09-07 19:50:21'),
(395, 71, 24, '1', '2025-09-07 19:50:21'),
(396, 71, 26, '1', '2025-09-07 19:50:21'),
(397, 71, 27, '1', '2025-09-07 19:50:21'),
(398, 71, 40, '1', '2025-09-07 19:50:21'),
(399, 71, 34, '1', '2025-09-07 19:50:21'),
(400, 71, 14, '1', '2025-09-07 19:50:21'),
(401, 71, 38, '1', '2025-09-07 19:50:21'),
(402, 71, 39, '1', '2025-09-07 19:50:21'),
(403, 71, 37, '20', '2025-09-07 19:50:21'),
(404, 71, 36, '20', '2025-09-07 19:50:21'),
(405, 71, 7, '20', '2025-09-07 19:50:21'),
(406, 71, 16, '451516', '2025-09-07 19:50:21'),
(407, 71, 8, 'Nuevo', '2025-09-07 19:50:21'),
(408, 72, 20, '1', '2025-09-07 21:08:01'),
(409, 72, 21, '1', '2025-09-07 21:08:01'),
(410, 72, 23, '12', '2025-09-07 21:08:01'),
(411, 72, 37, '123', '2025-09-07 21:08:01'),
(412, 72, 36, '123', '2025-09-07 21:08:01'),
(413, 72, 7, '123', '2025-09-07 21:08:01'),
(414, 72, 17, '123', '2025-09-07 21:08:01'),
(415, 72, 18, '123', '2025-09-07 21:08:01'),
(416, 72, 19, '123', '2025-09-07 21:08:01'),
(417, 72, 28, '1', '2025-09-07 21:08:01'),
(418, 72, 9, '1', '2025-09-07 21:08:01'),
(419, 72, 31, '1', '2025-09-07 21:08:01'),
(420, 72, 15, '1', '2025-09-07 21:08:01'),
(421, 72, 10, '1', '2025-09-07 21:08:01'),
(422, 72, 29, '1', '2025-09-07 21:08:01'),
(423, 72, 33, '1', '2025-09-07 21:08:01'),
(424, 72, 32, '1', '2025-09-07 21:08:01'),
(425, 72, 30, '1', '2025-09-07 21:08:01'),
(426, 72, 11, '1', '2025-09-07 21:08:01'),
(427, 72, 22, '1', '2025-09-07 21:08:01'),
(428, 72, 12, '1', '2025-09-07 21:08:01'),
(429, 72, 25, '1', '2025-09-07 21:08:01'),
(430, 72, 13, '1', '2025-09-07 21:08:01'),
(431, 72, 24, '1', '2025-09-07 21:08:01'),
(432, 72, 26, '1', '2025-09-07 21:08:01'),
(433, 72, 27, '1', '2025-09-07 21:08:01'),
(434, 72, 34, '1', '2025-09-07 21:08:01'),
(435, 72, 14, '1', '2025-09-07 21:08:01'),
(436, 72, 40, '1', '2025-09-07 21:08:01'),
(437, 72, 38, '1', '2025-09-07 21:08:01'),
(438, 72, 39, '1', '2025-09-07 21:08:01'),
(439, 72, 16, '1243124', '2025-09-07 21:08:01'),
(440, 72, 8, '123123', '2025-09-07 21:08:01'),
(441, 73, 20, '1', '2025-09-07 21:51:49'),
(442, 73, 21, '1', '2025-09-07 21:51:49'),
(443, 73, 23, '123', '2025-09-07 21:51:49'),
(444, 73, 37, '123', '2025-09-07 21:51:49'),
(445, 73, 36, '123', '2025-09-07 21:51:49'),
(446, 73, 7, '123', '2025-09-07 21:51:49'),
(447, 73, 17, '123', '2025-09-07 21:51:49'),
(448, 73, 18, '123', '2025-09-07 21:51:49'),
(449, 73, 19, '123', '2025-09-07 21:51:49'),
(450, 73, 28, '1', '2025-09-07 21:51:49'),
(451, 73, 9, '1', '2025-09-07 21:51:49'),
(452, 73, 31, '1', '2025-09-07 21:51:49'),
(453, 73, 15, '1', '2025-09-07 21:51:49'),
(454, 73, 10, '1', '2025-09-07 21:51:49'),
(455, 73, 29, '1', '2025-09-07 21:51:49'),
(456, 73, 33, '1', '2025-09-07 21:51:49'),
(457, 73, 32, '1', '2025-09-07 21:51:49'),
(458, 73, 30, '1', '2025-09-07 21:51:49'),
(459, 73, 11, '1', '2025-09-07 21:51:49'),
(460, 73, 22, '1', '2025-09-07 21:51:49'),
(461, 73, 12, '1', '2025-09-07 21:51:49'),
(462, 73, 25, '1', '2025-09-07 21:51:49'),
(463, 73, 13, '1', '2025-09-07 21:51:49'),
(464, 73, 24, '1', '2025-09-07 21:51:49'),
(465, 73, 26, '1', '2025-09-07 21:51:49'),
(466, 73, 27, '1', '2025-09-07 21:51:49');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `roles`
--

CREATE TABLE `roles` (
  `id` int(11) NOT NULL,
  `nombre` varchar(50) NOT NULL,
  `descripcion` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `roles`
--

INSERT INTO `roles` (`id`, `nombre`, `descripcion`, `created_at`, `updated_at`) VALUES
(1, 'admin', 'Administrador del sistema con acceso total', '2025-06-13 23:11:28', '2025-06-13 23:11:28'),
(2, 'vendedor', 'Vendedor con acceso a gestión de productos y ventas', '2025-06-13 23:11:28', '2025-06-13 23:11:28'),
(3, 'cliente', 'Cliente con acceso a compras y su perfil', '2025-06-13 23:11:28', '2025-06-13 23:11:28');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `tipos_propiedad`
--

CREATE TABLE `tipos_propiedad` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `descripcion` text DEFAULT NULL,
  `icono` varchar(100) DEFAULT NULL,
  `activo` tinyint(1) DEFAULT 1,
  `orden` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `tipos_propiedad`
--

INSERT INTO `tipos_propiedad` (`id`, `nombre`, `descripcion`, `icono`, `activo`, `orden`, `created_at`, `updated_at`) VALUES
(1, 'Casas', 'Casas unifamiliares y residenciales', 'home', 1, 1, '2025-08-23 23:11:19', '2025-08-28 04:31:07'),
(2, 'Departamento', 'Apartamentos y departamentos', 'apartment', 0, 2, '2025-08-23 23:11:19', '2025-08-28 04:31:07'),
(3, 'Terrenos', 'Lotes, terrenos y parcelas', 'landscape', 1, 2, '2025-08-23 23:11:19', '2025-08-28 04:31:07'),
(4, 'Locales Comerciales', 'Locales comerciales y espacios de negocio', 'store', 1, 3, '2025-08-23 23:11:19', '2025-08-28 04:31:07'),
(5, 'Oficina', 'Oficinas y espacios de trabajo', 'business', 0, 5, '2025-08-23 23:11:19', '2025-08-28 04:31:07'),
(6, 'Cochera', 'Cocheras y estacionamientos', 'garage', 0, 6, '2025-08-23 23:11:19', '2025-08-28 04:31:07'),
(8, 'Complejos de Cabañas', 'Complejos turísticos y cabañas', 'cabin', 1, 4, '2025-08-28 04:31:07', '2025-08-28 04:31:07'),
(9, 'Campos', 'Campos agrícolas y ganaderos', 'agriculture', 1, 5, '2025-08-28 04:31:07', '2025-08-28 04:31:07'),
(10, 'Fracciones', 'Fracciones y lotes urbanos', 'grid', 1, 6, '2025-08-28 04:31:07', '2025-08-28 04:31:07'),
(11, 'Tinglados', 'Tinglados y galpones industriales', 'warehouse', 1, 7, '2025-08-28 04:31:07', '2025-08-28 04:31:07'),
(12, 'Fondos de Comercio', 'Fondos de comercio y negocios', 'business', 1, 8, '2025-08-28 04:31:07', '2025-08-28 04:31:07');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `ubicaciones`
--

CREATE TABLE `ubicaciones` (
  `id` int(11) NOT NULL,
  `nombre` varchar(150) NOT NULL,
  `tipo` enum('provincia','ciudad','barrio','zona') NOT NULL,
  `parent_id` int(11) DEFAULT NULL,
  `codigo_postal` varchar(20) DEFAULT NULL,
  `codigo_postal_principal` varchar(20) DEFAULT NULL,
  `latitud` decimal(10,8) DEFAULT NULL,
  `longitud` decimal(11,8) DEFAULT NULL,
  `descripcion` text DEFAULT NULL,
  `zona_horaria` varchar(50) DEFAULT 'America/Argentina/Buenos_Aires',
  `activa` tinyint(1) DEFAULT 1,
  `orden` int(11) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `ubicaciones`
--

INSERT INTO `ubicaciones` (`id`, `nombre`, `tipo`, `parent_id`, `codigo_postal`, `codigo_postal_principal`, `latitud`, `longitud`, `descripcion`, `zona_horaria`, `activa`, `orden`, `created_at`, `updated_at`) VALUES
(1, 'San Luis', 'provincia', NULL, NULL, NULL, NULL, NULL, 'Provincia de San Luis, Argentina', 'America/Argentina/Buenos_Aires', 0, 1, '2025-08-25 20:31:26', '2025-08-29 08:09:30'),
(2, 'San Luis Capital', 'ciudad', 51, '5700', NULL, NULL, NULL, 'Ciudad capital de la provincia', 'America/Argentina/Buenos_Aires', 1, 1, '2025-08-25 20:31:26', '2025-08-29 08:15:34'),
(3, 'Villa Mercedes', 'ciudad', 51, '5730', NULL, NULL, NULL, 'Segunda ciudad mas importante de la provincia', 'America/Argentina/Buenos_Aires', 1, 2, '2025-08-25 20:31:26', '2025-08-29 08:21:21'),
(4, 'Merlo', 'ciudad', 51, '5881', NULL, NULL, NULL, 'Ciudad turistica en las sierras', 'America/Argentina/Buenos_Aires', 1, 3, '2025-08-25 20:31:26', '2025-08-29 08:21:38'),
(5, 'Carpinteria', 'ciudad', 51, '5883', NULL, NULL, NULL, 'Localidad turistica en las sierras', 'America/Argentina/Buenos_Aires', 1, 4, '2025-08-25 20:31:26', '2025-08-29 08:21:49'),
(6, 'La Toma', 'ciudad', 51, '5750', NULL, NULL, NULL, 'Ciudad minera', 'America/Argentina/Buenos_Aires', 1, 5, '2025-08-25 20:31:26', '2025-08-29 08:22:43'),
(7, 'Centro', 'barrio', 2, '5700', NULL, NULL, NULL, 'Centro histórico de San Luis', 'America/Argentina/Buenos_Aires', 1, 1, '2025-08-25 20:31:26', '2025-08-25 20:31:26'),
(8, 'Villa Mercedes Norte', 'barrio', 2, '5700', NULL, NULL, NULL, 'Zona norte de la ciudad', 'America/Argentina/Buenos_Aires', 1, 2, '2025-08-25 20:31:26', '2025-08-25 20:31:26'),
(9, 'Villa Mercedes Sur', 'barrio', 2, '5700', NULL, NULL, NULL, 'Zona sur de la ciudad', 'America/Argentina/Buenos_Aires', 1, 3, '2025-08-25 20:31:26', '2025-08-25 20:31:26'),
(10, 'Jardín de San Luis', 'barrio', 2, '5700', NULL, NULL, NULL, 'Barrio residencial', 'America/Argentina/Buenos_Aires', 1, 4, '2025-08-25 20:31:26', '2025-08-25 20:31:26'),
(11, 'La Florida', 'barrio', 2, '5700', NULL, NULL, NULL, 'Barrio residencial', 'America/Argentina/Buenos_Aires', 1, 5, '2025-08-25 20:31:26', '2025-08-25 20:31:26'),
(12, 'Centro Villa Mercedes', 'barrio', 3, '5730', NULL, NULL, NULL, 'Centro de Villa Mercedes', 'America/Argentina/Buenos_Aires', 1, 1, '2025-08-25 20:31:26', '2025-08-25 20:31:26'),
(13, 'Villa Reynolds', 'barrio', 3, '5730', NULL, NULL, NULL, 'Barrio residencial', 'America/Argentina/Buenos_Aires', 1, 2, '2025-08-25 20:31:26', '2025-08-25 20:31:26'),
(14, 'Villa Salles', 'barrio', 3, '5730', NULL, NULL, NULL, 'Barrio residencial', 'America/Argentina/Buenos_Aires', 1, 3, '2025-08-25 20:31:26', '2025-08-25 20:31:26'),
(15, 'Centro Merlo', 'barrio', 4, '5881', NULL, NULL, NULL, 'Centro de Merlo', 'America/Argentina/Buenos_Aires', 1, 1, '2025-08-25 20:31:26', '2025-08-25 20:31:26'),
(16, 'Rincón del Este', 'barrio', 4, '5881', NULL, NULL, NULL, 'Zona este de Merlo', 'America/Argentina/Buenos_Aires', 1, 2, '2025-08-25 20:31:26', '2025-08-25 20:31:26'),
(17, 'Los Cerrillos', 'barrio', 4, '5881', NULL, NULL, NULL, 'Zona de cerros', 'America/Argentina/Buenos_Aires', 1, 3, '2025-08-25 20:31:26', '2025-08-25 20:31:26'),
(18, 'Paso del Rey', 'barrio', 4, '5881', NULL, NULL, NULL, 'Zona turística', 'America/Argentina/Buenos_Aires', 1, 4, '2025-08-25 20:31:26', '2025-08-25 20:31:26'),
(19, 'Centro Carpintería', 'barrio', 5, '5883', NULL, NULL, NULL, 'Centro de Carpintería', 'America/Argentina/Buenos_Aires', 1, 1, '2025-08-25 20:31:26', '2025-08-28 15:58:40'),
(20, 'Las Chacras', 'barrio', 5, '5883', NULL, NULL, NULL, 'Zona rural', 'America/Argentina/Buenos_Aires', 1, 2, '2025-08-25 20:31:26', '2025-08-28 15:58:40'),
(21, 'El Trapiche', 'barrio', 5, '5883', NULL, NULL, NULL, 'Zona turística', 'America/Argentina/Buenos_Aires', 1, 3, '2025-08-25 20:31:26', '2025-08-28 15:58:40'),
(22, 'Buenos Aires', 'provincia', NULL, NULL, NULL, NULL, NULL, 'Provincia de Buenos Aires, Argentina', 'America/Argentina/Buenos_Aires', 0, 2, '2025-08-25 20:31:26', '2025-08-28 15:58:40'),
(23, 'Córdoba', 'provincia', NULL, NULL, NULL, NULL, NULL, 'Provincia de Córdoba, Argentina', 'America/Argentina/Buenos_Aires', 0, 3, '2025-08-25 20:31:26', '2025-08-28 15:58:40'),
(24, 'Mendoza', 'provincia', NULL, NULL, NULL, NULL, NULL, 'Provincia de Mendoza, Argentina', 'America/Argentina/Buenos_Aires', 0, 4, '2025-08-25 20:31:26', '2025-08-28 15:58:40'),
(25, 'La Plata', 'ciudad', 19, '1900', NULL, NULL, NULL, 'Capital de la provincia de Buenos Aires', 'America/Argentina/Buenos_Aires', 0, 1, '2025-08-25 20:31:26', '2025-08-28 15:58:40'),
(26, 'Mar del Plata', 'ciudad', 19, '7600', NULL, NULL, NULL, 'Ciudad turística', 'America/Argentina/Buenos_Aires', 0, 2, '2025-08-25 20:31:26', '2025-08-28 15:58:40'),
(27, 'Bahía Blanca', 'ciudad', 19, '8000', NULL, NULL, NULL, 'Ciudad portuaria', 'America/Argentina/Buenos_Aires', 0, 3, '2025-08-25 20:31:26', '2025-08-28 15:58:40'),
(28, 'Córdoba Capital', 'ciudad', 20, '5000', NULL, NULL, NULL, 'Capital de la provincia de Córdoba', 'America/Argentina/Buenos_Aires', 0, 1, '2025-08-25 20:31:26', '2025-08-28 15:58:40'),
(29, 'Villa Carlos Paz', 'ciudad', 20, '5152', NULL, NULL, NULL, 'Ciudad turística', 'America/Argentina/Buenos_Aires', 0, 2, '2025-08-25 20:31:26', '2025-08-28 15:58:40'),
(30, 'Alta Gracia', 'ciudad', 20, '5186', NULL, NULL, NULL, 'Ciudad histórica', 'America/Argentina/Buenos_Aires', 0, 3, '2025-08-25 20:31:26', '2025-08-28 15:58:40'),
(31, 'Mendoza Capital', 'ciudad', 21, '5500', NULL, NULL, NULL, 'Capital de la provincia de Mendoza', 'America/Argentina/Buenos_Aires', 0, 1, '2025-08-25 20:31:26', '2025-08-28 15:58:40'),
(32, 'San Rafael', 'ciudad', 21, '5600', NULL, NULL, NULL, 'Ciudad turística', 'America/Argentina/Buenos_Aires', 0, 2, '2025-08-25 20:31:26', '2025-08-28 15:58:40'),
(33, 'Malargüe', 'ciudad', 21, '5613', NULL, NULL, NULL, 'Ciudad turística', 'America/Argentina/Buenos_Aires', 0, 3, '2025-08-25 20:31:26', '2025-08-28 15:58:40'),
(34, 'cordoba', 'provincia', NULL, '', NULL, 0.00000000, 0.00000000, '', 'America/Argentina/Buenos_Aires', 0, 0, '2025-08-25 21:28:34', '2025-08-28 15:58:40'),
(35, 'Juana Koslay', 'ciudad', 1, NULL, NULL, NULL, NULL, NULL, 'America/Argentina/Buenos_Aires', 1, 6, '2025-08-28 15:58:40', '2025-08-28 15:58:40'),
(36, 'Potrero de los Funes', 'ciudad', 1, NULL, NULL, NULL, NULL, NULL, 'America/Argentina/Buenos_Aires', 1, 7, '2025-08-28 15:58:40', '2025-08-28 15:58:40'),
(37, 'San Francisco del Monte de Oro', 'ciudad', 1, NULL, NULL, NULL, NULL, NULL, 'America/Argentina/Buenos_Aires', 1, 8, '2025-08-28 15:58:40', '2025-08-28 15:58:40'),
(38, 'Nueva Galia', 'ciudad', 1, NULL, NULL, NULL, NULL, NULL, 'America/Argentina/Buenos_Aires', 1, 9, '2025-08-28 15:58:40', '2025-08-28 15:58:40'),
(39, 'Arizona', 'ciudad', 1, NULL, NULL, NULL, NULL, NULL, 'America/Argentina/Buenos_Aires', 1, 10, '2025-08-28 15:58:40', '2025-08-28 15:58:40'),
(40, 'Buena Esperanza', 'ciudad', 1, NULL, NULL, NULL, NULL, NULL, 'America/Argentina/Buenos_Aires', 1, 11, '2025-08-28 15:58:40', '2025-08-28 15:58:40'),
(41, 'Unión', 'ciudad', 1, NULL, NULL, NULL, NULL, NULL, 'America/Argentina/Buenos_Aires', 1, 12, '2025-08-28 15:58:40', '2025-08-28 15:58:40'),
(42, 'San Martín', 'ciudad', 1, NULL, NULL, NULL, NULL, NULL, 'America/Argentina/Buenos_Aires', 1, 13, '2025-08-28 15:58:40', '2025-08-28 15:58:40'),
(43, 'Justo Daract', 'ciudad', 1, NULL, NULL, NULL, NULL, NULL, 'America/Argentina/Buenos_Aires', 1, 14, '2025-08-28 15:58:40', '2025-08-28 15:58:40'),
(44, 'Naschel', 'ciudad', 1, NULL, NULL, NULL, NULL, NULL, 'America/Argentina/Buenos_Aires', 1, 15, '2025-08-28 15:58:40', '2025-08-28 15:58:40'),
(45, 'Tilisarao', 'ciudad', 1, NULL, NULL, NULL, NULL, NULL, 'America/Argentina/Buenos_Aires', 1, 16, '2025-08-28 15:58:40', '2025-08-28 15:58:40'),
(46, 'Concarán', 'ciudad', 1, NULL, NULL, NULL, NULL, NULL, 'America/Argentina/Buenos_Aires', 1, 17, '2025-08-28 15:58:40', '2025-08-28 15:58:40'),
(47, 'Quines', 'ciudad', 1, NULL, NULL, NULL, NULL, NULL, 'America/Argentina/Buenos_Aires', 1, 18, '2025-08-28 15:58:40', '2025-08-28 15:58:40'),
(48, 'Luján', 'ciudad', 1, NULL, NULL, NULL, NULL, NULL, 'America/Argentina/Buenos_Aires', 1, 19, '2025-08-28 15:58:40', '2025-08-28 15:58:40'),
(49, 'San Pablo', 'ciudad', 1, NULL, NULL, NULL, NULL, NULL, 'America/Argentina/Buenos_Aires', 1, 20, '2025-08-28 15:58:40', '2025-08-28 15:58:40'),
(50, 'Test Provincia', 'provincia', NULL, NULL, NULL, NULL, NULL, NULL, 'America/Argentina/Buenos_Aires', 0, 0, '2025-08-29 08:09:23', '2025-08-29 08:14:27'),
(51, 'San Luis', 'provincia', NULL, NULL, NULL, NULL, NULL, 'Provincia de San Luis, Argentina', 'America/Argentina/Buenos_Aires', 1, 1, '2025-08-29 08:14:37', '2025-08-29 08:14:37'),
(52, 'test padre nivel 1', 'provincia', NULL, '', NULL, NULL, NULL, '', 'America/Argentina/Buenos_Aires', 0, 0, '2025-08-31 23:07:37', '2025-08-31 23:08:09'),
(53, 'test hija nivel 2', 'ciudad', 52, '', NULL, NULL, NULL, '', 'America/Argentina/Buenos_Aires', 0, 0, '2025-08-31 23:07:56', '2025-08-31 23:08:06'),
(54, 'test ubicaicon 1', 'provincia', NULL, '', NULL, NULL, NULL, '', 'America/Argentina/Buenos_Aires', 0, 0, '2025-09-10 03:07:39', '2025-09-10 03:07:43');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `apellido` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `rol_id` int(11) NOT NULL,
  `activo` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`id`, `nombre`, `apellido`, `email`, `password`, `rol_id`, `activo`, `created_at`, `updated_at`) VALUES
(1, 'Admin', 'Sistema', 'admin@tiendadeprueba.com', '$2y$10$6cstSxY9hkGNVZGNp8GJrOrnUTWtIukAel4xhJdpxC9EEamS/xiGG', 1, 1, '2025-06-13 23:11:28', '2025-06-13 23:11:28'),
(2, 'Juan', 'Vendedor', 'vendedor@tiendadeprueba.com', '$2y$10$6cstSxY9hkGNVZGNp8GJrOrnUTWtIukAel4xhJdpxC9EEamS/xiGG', 2, 1, '2025-06-13 23:11:28', '2025-06-13 23:11:28'),
(3, 'Maria', 'Cliente', 'cliente@tiendadeprueba.com', '$2y$10$6cstSxY9hkGNVZGNp8GJrOrnUTWtIukAel4xhJdpxC9EEamS/xiGG', 3, 1, '2025-06-13 23:11:28', '2025-06-13 23:11:28');

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `visitas_propiedades`
--

CREATE TABLE `visitas_propiedades` (
  `id` int(11) NOT NULL,
  `propiedad_id` int(11) NOT NULL,
  `usuario_id` int(11) DEFAULT NULL,
  `ip_address` varchar(45) NOT NULL,
  `user_agent` text DEFAULT NULL,
  `fecha_visita` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Estructura para la vista `propiedades_completas`
--
DROP TABLE IF EXISTS `propiedades_completas`;

CREATE ALGORITHM=UNDEFINED DEFINER=`root`@`localhost` SQL SECURITY DEFINER VIEW `propiedades_completas`  AS SELECT `p`.`id` AS `id`, `p`.`codigo_propiedad` AS `codigo_propiedad`, `p`.`codigo` AS `codigo`, `p`.`titulo` AS `titulo`, `p`.`descripcion` AS `descripcion`, `p`.`tipo_propiedad_id` AS `tipo_propiedad_id`, `p`.`precio` AS `precio`, `p`.`precio_oferta` AS `precio_oferta`, `p`.`expensas` AS `expensas`, `p`.`moneda` AS `moneda`, `p`.`operacion` AS `operacion`, `p`.`estado` AS `estado`, `p`.`direccion` AS `direccion`, `p`.`google_maps_url` AS `google_maps_url`, `p`.`barrio` AS `barrio`, `p`.`ciudad` AS `ciudad`, `p`.`provincia` AS `provincia`, `p`.`codigo_postal` AS `codigo_postal`, `p`.`ubicacion_id` AS `ubicacion_id`, `p`.`ubicacion_barrio_id` AS `ubicacion_barrio_id`, `p`.`latitud` AS `latitud`, `p`.`longitud` AS `longitud`, `p`.`metros_cuadrados` AS `metros_cuadrados`, `p`.`habitaciones` AS `habitaciones`, `p`.`banos` AS `banos`, `p`.`ambientes` AS `ambientes`, `p`.`ano_construccion` AS `ano_construccion`, `p`.`disponible_desde` AS `disponible_desde`, `p`.`contacto_telefono` AS `contacto_telefono`, `p`.`contacto_email` AS `contacto_email`, `p`.`destacada` AS `destacada`, `p`.`destacada_hasta` AS `destacada_hasta`, `p`.`activa` AS `activa`, `p`.`usuario_id` AS `usuario_id`, `p`.`created_at` AS `created_at`, `p`.`updated_at` AS `updated_at`, `tp`.`nombre` AS `tipo_propiedad_nombre`, `tp`.`icono` AS `tipo_propiedad_icono`, `u`.`nombre` AS `usuario_nombre`, `u`.`apellido` AS `usuario_apellido`, `u`.`email` AS `usuario_email`, `ub_ciudad`.`nombre` AS `ubicacion_ciudad_nombre`, `ub_barrio`.`nombre` AS `ubicacion_barrio_nombre`, (select count(0) from `imagenes_propiedades` `ip` where `ip`.`propiedad_id` = `p`.`id` and `ip`.`activa` = 1) AS `total_imagenes`, (select count(0) from `propiedad_caracteristicas` `pc` where `pc`.`propiedad_id` = `p`.`id`) AS `total_caracteristicas`, (select count(0) from `favoritos` `f` where `f`.`propiedad_id` = `p`.`id`) AS `total_favoritos`, (select count(0) from `visitas_propiedades` `vp` where `vp`.`propiedad_id` = `p`.`id`) AS `total_visitas` FROM ((((`propiedades` `p` left join `tipos_propiedad` `tp` on(`p`.`tipo_propiedad_id` = `tp`.`id`)) left join `usuarios` `u` on(`p`.`usuario_id` = `u`.`id`)) left join `ubicaciones` `ub_ciudad` on(`p`.`ubicacion_id` = `ub_ciudad`.`id`)) left join `ubicaciones` `ub_barrio` on(`p`.`ubicacion_barrio_id` = `ub_barrio`.`id`)) WHERE `p`.`activa` = 1 ;

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `banners`
--
ALTER TABLE `banners`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `caracteristicas`
--
ALTER TABLE `caracteristicas`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nombre` (`nombre`);

--
-- Indices de la tabla `configuracion_sistema`
--
ALTER TABLE `configuracion_sistema`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `clave` (`clave`);

--
-- Indices de la tabla `contactos`
--
ALTER TABLE `contactos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_contactos_propiedad` (`propiedad_id`),
  ADD KEY `idx_contactos_estado` (`estado`);

--
-- Indices de la tabla `favoritos`
--
ALTER TABLE `favoritos`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_favorito` (`usuario_id`,`propiedad_id`),
  ADD KEY `idx_favoritos_usuario` (`usuario_id`),
  ADD KEY `idx_favoritos_propiedad` (`propiedad_id`);

--
-- Indices de la tabla `historial_precios`
--
ALTER TABLE `historial_precios`
  ADD PRIMARY KEY (`id`),
  ADD KEY `usuario_id` (`usuario_id`),
  ADD KEY `idx_historial_propiedad` (`propiedad_id`),
  ADD KEY `idx_historial_fecha` (`fecha_cambio`);

--
-- Indices de la tabla `imagenes_propiedades`
--
ALTER TABLE `imagenes_propiedades`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_imagenes_propiedad` (`propiedad_id`);

--
-- Indices de la tabla `propiedades`
--
ALTER TABLE `propiedades`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `codigo_propiedad` (`codigo_propiedad`),
  ADD KEY `usuario_id` (`usuario_id`),
  ADD KEY `idx_propiedades_tipo` (`tipo_propiedad_id`),
  ADD KEY `idx_propiedades_estado` (`estado`),
  ADD KEY `idx_propiedades_operacion` (`operacion`),
  ADD KEY `idx_propiedades_destacada` (`destacada`),
  ADD KEY `idx_propiedades_activa` (`activa`),
  ADD KEY `idx_propiedades_ubicacion` (`ubicacion_id`),
  ADD KEY `idx_propiedades_ubicacion_barrio` (`ubicacion_barrio_id`),
  ADD KEY `idx_propiedades_codigo` (`codigo_propiedad`),
  ADD KEY `idx_propiedades_precio` (`precio`),
  ADD KEY `idx_propiedades_metros` (`metros_cuadrados`),
  ADD KEY `idx_propiedades_fecha_creacion` (`created_at`);

--
-- Indices de la tabla `propiedad_caracteristicas`
--
ALTER TABLE `propiedad_caracteristicas`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_propiedad_caracteristica` (`propiedad_id`,`caracteristica_id`),
  ADD KEY `caracteristica_id` (`caracteristica_id`);

--
-- Indices de la tabla `roles`
--
ALTER TABLE `roles`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nombre` (`nombre`);

--
-- Indices de la tabla `tipos_propiedad`
--
ALTER TABLE `tipos_propiedad`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `nombre` (`nombre`);

--
-- Indices de la tabla `ubicaciones`
--
ALTER TABLE `ubicaciones`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_ubicaciones_tipo` (`tipo`),
  ADD KEY `idx_ubicaciones_parent` (`parent_id`),
  ADD KEY `idx_ubicaciones_activa` (`activa`),
  ADD KEY `idx_ubicaciones_orden` (`orden`);

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD KEY `rol_id` (`rol_id`);

--
-- Indices de la tabla `visitas_propiedades`
--
ALTER TABLE `visitas_propiedades`
  ADD PRIMARY KEY (`id`),
  ADD KEY `usuario_id` (`usuario_id`),
  ADD KEY `idx_visitas_propiedad` (`propiedad_id`),
  ADD KEY `idx_visitas_fecha` (`fecha_visita`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `banners`
--
ALTER TABLE `banners`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT de la tabla `caracteristicas`
--
ALTER TABLE `caracteristicas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=65;

--
-- AUTO_INCREMENT de la tabla `configuracion_sistema`
--
ALTER TABLE `configuracion_sistema`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=17;

--
-- AUTO_INCREMENT de la tabla `contactos`
--
ALTER TABLE `contactos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `favoritos`
--
ALTER TABLE `favoritos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `historial_precios`
--
ALTER TABLE `historial_precios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `imagenes_propiedades`
--
ALTER TABLE `imagenes_propiedades`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=143;

--
-- AUTO_INCREMENT de la tabla `propiedades`
--
ALTER TABLE `propiedades`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=74;

--
-- AUTO_INCREMENT de la tabla `propiedad_caracteristicas`
--
ALTER TABLE `propiedad_caracteristicas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=467;

--
-- AUTO_INCREMENT de la tabla `roles`
--
ALTER TABLE `roles`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT de la tabla `tipos_propiedad`
--
ALTER TABLE `tipos_propiedad`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT de la tabla `ubicaciones`
--
ALTER TABLE `ubicaciones`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=55;

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT de la tabla `visitas_propiedades`
--
ALTER TABLE `visitas_propiedades`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `contactos`
--
ALTER TABLE `contactos`
  ADD CONSTRAINT `contactos_ibfk_1` FOREIGN KEY (`propiedad_id`) REFERENCES `propiedades` (`id`) ON DELETE SET NULL;

--
-- Filtros para la tabla `favoritos`
--
ALTER TABLE `favoritos`
  ADD CONSTRAINT `favoritos_ibfk_1` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `favoritos_ibfk_2` FOREIGN KEY (`propiedad_id`) REFERENCES `propiedades` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `historial_precios`
--
ALTER TABLE `historial_precios`
  ADD CONSTRAINT `historial_precios_ibfk_1` FOREIGN KEY (`propiedad_id`) REFERENCES `propiedades` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `historial_precios_ibfk_2` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`) ON DELETE SET NULL;

--
-- Filtros para la tabla `imagenes_propiedades`
--
ALTER TABLE `imagenes_propiedades`
  ADD CONSTRAINT `imagenes_propiedades_ibfk_1` FOREIGN KEY (`propiedad_id`) REFERENCES `propiedades` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `propiedades`
--
ALTER TABLE `propiedades`
  ADD CONSTRAINT `fk_propiedades_ubicacion` FOREIGN KEY (`ubicacion_id`) REFERENCES `ubicaciones` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `fk_propiedades_ubicacion_barrio` FOREIGN KEY (`ubicacion_barrio_id`) REFERENCES `ubicaciones` (`id`) ON DELETE SET NULL,
  ADD CONSTRAINT `propiedades_ibfk_1` FOREIGN KEY (`tipo_propiedad_id`) REFERENCES `tipos_propiedad` (`id`),
  ADD CONSTRAINT `propiedades_ibfk_2` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`) ON DELETE SET NULL;

--
-- Filtros para la tabla `propiedad_caracteristicas`
--
ALTER TABLE `propiedad_caracteristicas`
  ADD CONSTRAINT `propiedad_caracteristicas_ibfk_1` FOREIGN KEY (`propiedad_id`) REFERENCES `propiedades` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `propiedad_caracteristicas_ibfk_2` FOREIGN KEY (`caracteristica_id`) REFERENCES `caracteristicas` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `ubicaciones`
--
ALTER TABLE `ubicaciones`
  ADD CONSTRAINT `ubicaciones_ibfk_1` FOREIGN KEY (`parent_id`) REFERENCES `ubicaciones` (`id`) ON DELETE CASCADE;

--
-- Filtros para la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD CONSTRAINT `usuarios_ibfk_1` FOREIGN KEY (`rol_id`) REFERENCES `roles` (`id`);

--
-- Filtros para la tabla `visitas_propiedades`
--
ALTER TABLE `visitas_propiedades`
  ADD CONSTRAINT `visitas_propiedades_ibfk_1` FOREIGN KEY (`propiedad_id`) REFERENCES `propiedades` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `visitas_propiedades_ibfk_2` FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
