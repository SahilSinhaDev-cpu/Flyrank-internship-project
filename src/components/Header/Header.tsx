import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

type Props = { onHomeClick?: () => void };

export function Header({ onHomeClick }: Props) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header className="header">
      <Link to="/" onClick={onHomeClick} className="brand">MovieApp</Link>
      <nav aria-label="Main navigation">
        <Link to="/" onClick={onHomeClick}>Home</Link>
        <Link to="/favorites">Favorites</Link>
        {user ? (
          <button type="button" onClick={handleLogout}>Logout</button>
        ) : (
          <Link to="/auth">Login</Link>
        )}
      </nav>
    </header>
  );
}
