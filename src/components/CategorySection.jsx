import { Box, Container, Typography } from '@mui/material'
import { categories } from '../data/nomaData'
import CategoryCard from './CategoryCard'

function CategorySection() {
  return (
    <Box
      component="section"
      id="categories"
      aria-labelledby="categories-heading"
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
          CURATED ESSENTIALS
        </Typography>

        <Typography
          id="categories-heading"
          variant="h2"
          sx={{
            textAlign: 'center',
            fontSize: { xs: '1.875rem', md: '2.375rem' },
            color: 'text.primary',
            mb: { xs: 4, md: 5 },
          }}
        >
          Shop by Category
        </Typography>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'repeat(2, 1fr)',
              sm: 'repeat(3, 1fr)',
              lg: 'repeat(6, 1fr)',
            },
            gap: { xs: 2, sm: 2.5, md: 3 },
          }}
        >
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </Box>
      </Container>
    </Box>
  )
}

export default CategorySection
