import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, IconButton } from '@mui/material';
import { useState } from 'react';

const mockCertifications = [
  { id: 'CERT-001', seller: 'AgroCoir Ltd', product: 'Premium Pith', status: 'PENDING' },
  { id: 'CERT-002', seller: 'GreenHusk', product: 'Geotextiles', status: 'APPROVED' },
];

const CertificationWorkflow = () => {
  const [certs, setCerts] = useState(mockCertifications);

  const handleAction = (id: string, action: string) => {
    setCerts(certs.map(c => c.id === id ? { ...c, status: action } : c));
  };

  return (
    <Box>
      <Typography variant="h4" mb={4} fontWeight="bold">
        Quality Assurance Desk
      </Typography>
      <TableContainer component={Paper} className="glass">
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><b>ID</b></TableCell>
              <TableCell><b>Seller</b></TableCell>
              <TableCell><b>Product</b></TableCell>
              <TableCell><b>Status</b></TableCell>
              <TableCell align="right"><b>Actions</b></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {certs.map((cert) => (
              <TableRow key={cert.id} hover>
                <TableCell>{cert.id}</TableCell>
                <TableCell>{cert.seller}</TableCell>
                <TableCell>{cert.product}</TableCell>
                <TableCell>
                  <Typography color={cert.status === 'APPROVED' ? 'success.main' : cert.status === 'REJECTED' ? 'error.main' : 'warning.main'} fontWeight="bold">
                    {cert.status}
                  </Typography>
                </TableCell>
                <TableCell align="right">
                  <Button size="small" variant="outlined" color="success" sx={{ mr: 1 }} onClick={() => handleAction(cert.id, 'APPROVED')} disabled={cert.status === 'APPROVED'}>Approve</Button>
                  <Button size="small" variant="outlined" color="error" onClick={() => handleAction(cert.id, 'REJECTED')} disabled={cert.status === 'REJECTED'}>Reject</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default CertificationWorkflow;
