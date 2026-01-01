import React, { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { PropiedadesProvider } from './context/PropiedadesContext';
import { TiposPropiedadProvider } from './context/TiposPropiedadContext';
import { CaracteristicasProvider } from './context/CaracteristicasContext';
import Layout from './Components/Layout/Layout';
import ErrorBoundary from './Components/UI/ErrorBoundary/ErrorBoundary';
const Home = lazy(() => import('./Pages/Home/Home'));
const Catalogo = lazy(() => import('./Pages/Catalogo/Catalogo'));
const PropiedadDetalle = lazy(() => import('./Pages/PropiedadDetalle/PropiedadDetalle'));
const VenderPropiedad = lazy(() => import('./Pages/VenderPropiedad/VenderPropiedad'));
const Constructora = lazy(() => import('./Pages/Constructora/Constructora'));
const Nosotros = lazy(() => import('./Pages/Nosotros/Nosotros'));
const MapaPropiedades = lazy(() => import('./Pages/MapaPropiedades/MapaPropiedades'));
const Admin = lazy(() => import('./Pages/Admin/Admin'));
const AdminUbicaciones = lazy(() => import('./Pages/Admin/AdminUbicaciones'));
const CrearUbicacion = lazy(() => import('./Pages/Admin/CrearUbicacion'));
const PropiedadesAdmin = lazy(() => import('./Pages/Admin/PropiedadesAdmin/PropiedadesAdmin'));

import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
const CrearPropiedad = lazy(() => import('./Pages/Propiedades/CrearPropiedad/CrearPropiedad'));
const EditarPropiedad = lazy(() => import('./Pages/Propiedades/EditarPropiedad/EditarPropiedad'));
import Loader from './Components/UI/Loader/Loader';
import './App.css';

function App() {
    const isDevelopment = import.meta.env.MODE === 'development';
    // En desarrollo, usar '/' para que funcione desde la raíz
    const basename = isDevelopment ? '/' : (import.meta.env.VITE_BASENAME || '/inmobiliariagenerica');

    const [loading, setLoading] = useState(true);

    // Configuración optimizada de React Query
    // En desarrollo, se puede desactivar el caché para debug usando VITE_DISABLE_QUERY_CACHE
    const disableCache = isDevelopment && import.meta.env.VITE_DISABLE_QUERY_CACHE === 'true';

    // Crear QueryClient con configuración optimizada
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: {
                // Retry automático para errores de red y servidor
                retry: (failureCount, error) => {
                    // No reintentar si es un error del cliente (400-499) excepto 408 (timeout)
                    if (error?.response?.status) {
                        const status = error.response.status;
                        if (status >= 400 && status < 500 && status !== 408) {
                            return false;
                        }
                    }
                    // Reintentar hasta 3 veces para errores de red o servidor
                    return failureCount < 3;
                },
                retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000), // Backoff exponencial
                refetchOnWindowFocus: false,
                // Configuración de caché según el entorno
                staleTime: disableCache ? 0 : 5 * 60 * 1000, // 5 minutos (0 en desarrollo si está deshabilitado)
                gcTime: disableCache ? 0 : 10 * 60 * 1000, // 10 minutos (gcTime reemplaza a cacheTime en v5)
                // Nota: En React Query v5, cacheTime se renombró a gcTime
            },
            mutations: {
                // Retry para mutaciones (crear, actualizar, eliminar)
                retry: (failureCount, error) => {
                    // No reintentar si es un error del cliente (400-499) excepto 408 (timeout)
                    if (error?.response?.status) {
                        const status = error.response.status;
                        if (status >= 400 && status < 500 && status !== 408) {
                            return false;
                        }
                    }
                    // Reintentar solo 1 vez para mutaciones
                    return failureCount < 1;
                },
                retryDelay: 1000,
            },
        },
    });

    useEffect(() => {
        // Simula carga inicial, puedes reemplazar con lógica real si lo deseas
        const timer = setTimeout(() => setLoading(false), 1200);
        return () => clearTimeout(timer);
    }, []);

    if (loading) return <Loader />;

    return (
        <QueryClientProvider client={queryClient}>
            <AuthProvider>
                <ToastProvider>
                    <Router basename={basename}>
                        <TiposPropiedadProvider>
                            <CaracteristicasProvider>
                                <PropiedadesProvider>
                                    <Layout>
                                        <ErrorBoundary>
                                            <Suspense fallback={<Loader />}>
                                                <Routes>
                                                    <Route path="/" element={<Home />} />

                                                    <Route path="/propiedades" element={<Catalogo />} />
                                                    <Route path="/propiedades/crear" element={<CrearPropiedad />} />
                                                    <Route path="/propiedades/editar/:id" element={<EditarPropiedad />} />

                                                    <Route path="/propiedades/:id" element={<PropiedadDetalle />} />
                                                    <Route path="/vender-propiedad" element={<VenderPropiedad />} />
                                                    <Route path="/constructora" element={<Constructora />} />
                                                    <Route path="/nosotros" element={<Nosotros />} />
                                                    <Route path="/mapa-propiedades" element={<MapaPropiedades />} />

                                                    {/* Rutas de Administración */}
                                                    <Route path="/admin" element={<Admin />} />
                                                    <Route path="/admin/ubicaciones" element={<AdminUbicaciones />} />
                                                    <Route path="/admin/ubicaciones/crear" element={<CrearUbicacion />} />
                                                    <Route path="/admin/propiedades" element={<PropiedadesAdmin />} />
                                                </Routes>
                                            </Suspense>
                                        </ErrorBoundary>
                                    </Layout>
                                </PropiedadesProvider>
                            </CaracteristicasProvider>
                        </TiposPropiedadProvider>
                    </Router>
                </ToastProvider>
            </AuthProvider>
        </QueryClientProvider>
    );
}

export default App;
