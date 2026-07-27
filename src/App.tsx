import { Navigate, Route, Routes } from 'react-router-dom';
import { Header } from './components/Header/Header';
import { useAuth } from './hooks/useAuth';
import { AuthView } from './pages/auth/AuthView';
import { FavoritesView } from './pages/favorites/FavoritesView';
import { HomeView } from './pages/home/HomeView';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, authLoading } = useAuth();
  if (authLoading) return <main className="page"><p>Restoring session…</p></main>;
  return user ? <>{children}</> : <Navigate to="/auth" replace />;
}

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/auth" element={<AuthView />} />
        <Route path="/favorites" element={<ProtectedRoute><FavoritesView /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
