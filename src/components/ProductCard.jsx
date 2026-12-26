import { useState } from 'react'
import FavoriteIcon from '@mui/icons-material/Favorite'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import {
  Box,
  Button,
  Card,
  IconButton,
  Rating,
  Stack,
  Typography,
} from '@mui/material'

const rupiahFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
})

function ProductCard({ product, onAddToCart }) {
  const [wishlisted, setWishlisted] = useState(false)

  return (
    <Card
      elevation={0}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'transparent',
        borderRadius: 2,
      }}
    >
      <Box
        sx={{
          position: 'relative',
          aspectRatio: '1 / 1',
          overflow: 'hidden',
          borderRadius: 2,
          bgcolor: 'background.paper',
          '&:hover .product-image': {
            transform: 'scale(1.05)',
          },
        }}
      >
        <Box
          component="img"
          className="product-image"
          src={product.image}
          alt={product.alt}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            transform: 'scale(1.02)',
            transition: 'transform 0.35s ease',
          }}
        />

        <IconButton
          size="small"
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={wishlisted}
          onClick={() => setWishlisted((prev) => !prev)}
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            bgcolor: 'rgba(250, 246, 240, 0.88)',
            color: wishlisted ? 'primary.main' : 'text.primary',
            '&:hover': {
              bgcolor: 'background.default',
            },
          }}
        >
          {wishlisted ? (
            <FavoriteIcon fontSize="small" />
          ) : (
            <FavoriteBorderIcon fontSize="small" />
          )}
        </IconButton>
      </Box>

      <Box
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          pt: 1.75,
        }}
      >
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 500,
            color: 'text.primary',
            lineHeight: 1.35,
            fontSize: { xs: '0.9375rem', sm: '1rem' },
          }}
        >
          {product.name}
        </Typography>

        <Stack direction="row" alignItems="center" spacing={0.75} sx={{ mt: 0.5 }}>
          <Rating
            value={product.rating}
            precision={0.1}
            size="small"
            readOnly
          />
          <Typography variant="caption" color="text.secondary">
            {product.rating}
          </Typography>
        </Stack>

        <Typography
          variant="body1"
          sx={{
            fontWeight: 600,
            color: 'text.primary',
            mt: 0.75,
            mb: 2,
            fontSize: { xs: '0.9375rem', sm: '1rem' },
          }}
        >
          {rupiahFormatter.format(product.price)}
        </Typography>

        <Button
          variant="outlined"
          color="primary"
          fullWidth
          onClick={() => onAddToCart?.(product)}
          sx={{
            mt: 'auto',
            borderRadius: 1,
            py: 0.9,
            fontSize: { xs: '0.8125rem', sm: '0.875rem' },
            '&:hover': {
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              borderColor: 'primary.main',
            },
          }}
        >
          Add to Cart
        </Button>
      </Box>
    </Card>
  )
}

export default ProductCard
