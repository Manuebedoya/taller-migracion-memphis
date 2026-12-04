import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './components/Layout';
import InicioPage from './pages/InicioPage';
import EspecialidadesPage from './pages/EspecialidadesPage';
import EquipoPage from './pages/EquipoPage';
import PlanesPage from './pages/PlanesPage';
import TecnologiaPage from './pages/TecnologiaPage';
import CitaPage from './pages/CitaPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <InicioPage /> },
      { path: 'areas', element: <EspecialidadesPage /> },
      { path: 'equipo', element: <EquipoPage /> },
      { path: 'planes', element: <PlanesPage /> },
      { path: 'clinica', element: <TecnologiaPage /> },
      { path: 'cita', element: <CitaPage /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}