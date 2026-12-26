import { Box, Container, Typography } from '@mui/material'
import { featuredProducts } from '../data/nomaData'
import ProductCard from './ProductCard'

function FeaturedProductsSection({ onAddToCart }) {
  return (
    <Box
      component="section"
      id="shop"
      aria-labelledby="featured-heading"
      sx={{
        py: { xs: 6, md: 9 },
        bgcolor: 'background.default',
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="overline"
          sx={{
            display: 'block',
            textAlign: 'center',
            color: 'primary.main',
            fontWeight: 600,
            letterSpacing: '0.16em',
            mb: 0.75,
          }}
        >
          CURATED PIECES
        </Typography>

        <Typography
          id="featured-heading"
          variant="h2"
          sx={{
            textAlign: 'center',
            fontSize: { xs: '1.875rem', md: '2.375rem' },
            color: 'text.primary',
            mb: { xs: 4, md: 5 },
          }}
        >
          Featured Products
        </Typography>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, 1fr)',
              sm: 'repeat(2, 1fr)',
              lg: 'repeat(4, 1fr)',
            },
            gap: { xs: 2, sm: 3 },
          }}
        >
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </Box>
      </Container>
    </Box>
  )
}

export default FeaturedProductsSection
