import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import ProtectedRoute from '../auth/ProtectedRoute';
import ProductListing from '../features/products/ProductListing';
import CertificationWorkflow from '../features/certifications/CertificationWorkflow';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        {/* Public or shared Buyer access */}
        <Route index element={
          <ProtectedRoute roles={['BUYER', 'SELLER']}>
            <ProductListing />
          </ProtectedRoute>
        } />
        
        {/* Specific Role Access */}
        <Route path="inspector" element={
          <ProtectedRoute roles={['INSPECTOR', 'ADMIN']}>
            <CertificationWorkflow />
          </ProtectedRoute>
        } />

        <Route path="unauthorized" element={<h2>Unauthorized Access. Minimum permissions required.</h2>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
