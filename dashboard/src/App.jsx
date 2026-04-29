import { Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import { useToast } from './hooks/useToast';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import PlacesPage from './pages/PlacesPage';
import PlaceEditPage from './pages/PlaceEditPage';
import MapPage from './pages/MapPage';
import AppLayout from './components/layout/AppLayout';
import Toast from './components/common/Toast';

function ProtectedRoute() {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <Outlet />;
}

function PublicOnlyRoute() {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;
  return <Outlet />;
}

export default function App() {
  const { toasts, removeToast } = useToast();

  return (
    <>
      <Routes>
        <Route element={<PublicOnlyRoute />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/places" element={<PlacesPage />} />
            <Route path="/places/:id" element={<PlaceEditPage />} />
            <Route path="/map" element={<MapPage />} />
          </Route>
        </Route>
      </Routes>

      <Toast items={toasts} onClose={removeToast} />
    </>
  );
}