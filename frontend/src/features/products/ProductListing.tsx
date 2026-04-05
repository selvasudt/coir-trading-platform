import { useQuery } from '@tanstack/react-query';
import { Typography, Grid, Card, CardContent, CardMedia, Button, Box, Chip } from '@mui/material';
import axiosInstance from '../../api/axiosInstance';

// Mock fetching function until backend is ready
const fetchProducts = async () => {
  // return (await axiosInstance.get('/products')).data;
  return new Promise((resolve) => setTimeout(() => resolve([
    { id: 1, name: 'Premium Coir Pith Block', price: 15.0, stock: 500, quality: 'A Grade' },
    { id: 2, name: 'Coir Geotextile Mesh', price: 45.5, stock: 120, quality: 'Export' },
    { id: 3, name: 'Coconut Husk Chips', price: 10.0, stock: 300, quality: 'B Grade' },
  ]), 800));
};

const ProductListing = () => {
  const { data: products, isLoading, error } = useQuery({ queryKey: ['products'], queryFn: fetchProducts });

  if (isLoading) return <Typography>Loading premium products...</Typography>;
  if (error) return <Typography color="error">Failed to load market data.</Typography>;

  return (
    <Box>
      <Typography variant="h4" mb={4} fontWeight="bold" color="primary.dark">
        Global Marketplace
      </Typography>
      <Grid container spacing={4}>
        {(products as any[]).map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <Card className="hover-lift" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <Box p={2} pb={0}>
                <Chip label={product.quality} color="secondary" size="small" />
              </Box>
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  {product.name}
                </Typography>
                <Typography variant="h5" color="primary.main" fontWeight="bold" gutterBottom>
                  ${product.price.toFixed(2)}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Available Stock: {product.stock} units
                </Typography>
              </CardContent>
              <Box p={2} pt={0}>
                <Button fullWidth variant="contained" color="primary">
                  Place Order
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ProductListing;
