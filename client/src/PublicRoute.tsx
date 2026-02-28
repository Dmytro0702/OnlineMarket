import { Navigate } from 'react-router-dom';
import { ReactNode } from 'react';

type PublicRouteProps = {
  children: ReactNode;
};

function PublicRoute({ children }: PublicRouteProps) {
  const token = localStorage.getItem('token');

  if (token) {
    return <Navigate to="/home" replace />;
  }

  return <>{children}</>;
}

export default PublicRoute;