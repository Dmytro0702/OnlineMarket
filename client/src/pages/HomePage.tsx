import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { API_BASE_URL } from '../api';

type StoredUser = {
  _id: string;
  name: string;
  email: string;
  role: string;
};

function HomePage() {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const storedUser = localStorage.getItem('user');
  const token = localStorage.getItem('token');

  const user: StoredUser | null = storedUser ? JSON.parse(storedUser) : null;

  const handleLogout = async () => {
    if (!token) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      navigate('/login');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = fetch(`${API_BASE_URL}/api/auth/logout`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Logout failed');
      }

      localStorage.removeItem('token');
      localStorage.removeItem('user');
      navigate('/login');
    } catch (logoutError) {
      if (logoutError instanceof Error) {
        setError(logoutError.message);
      } else {
        setError('Unexpected error');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '24px' }}>
      <h1>Home Page</h1>

      {user ? (
        <div>
          <p>You are logged in.</p>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
          <p>Role: {user.role}</p>
        </div>
      ) : (
        <p>No user data found in localStorage.</p>
      )}

      <button onClick={handleLogout} disabled={loading}>
        {loading ? 'Logging out...' : 'Logout'}
      </button>

      {error && <p>{error}</p>}
    </div>
  );
}

export default HomePage;