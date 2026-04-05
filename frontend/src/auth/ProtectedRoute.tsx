import { useKeycloak } from '@react-keycloak/web';
import { Navigate } from 'react-router-dom';
import { CircularProgress, Box } from '@mui/material';

interface ProtectedRouteProps {
  children: JSX.Element;
  roles?: string[];
}

const ProtectedRoute = ({ children, roles }: ProtectedRouteProps) => {
  const { keycloak, initialized } = useKeycloak();

  if (!initialized) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress color="primary" />
      </Box>
    );
  }

  if (!keycloak.authenticated) {
    keycloak.login();
    return null;
  }

  if (roles && roles.length > 0) {
    const hasRole = roles.some((role) => keycloak.hasRealmRole(role));
    if (!hasRole) {
      return <Navigate to="/unauthorized" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
