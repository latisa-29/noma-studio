import { Box, Card, CardActionArea, Typography } from '@mui/material'

function CategoryCard({ category }) {
  return (
    <Card
      elevation={0}
      sx={{
        bgcolor: 'transparent',
        borderRadius: 2,
      }}
    >
      <CardActionArea
        component="a"
        href={`#${category.id}`}
        sx={{
          display: 'block',
          textAlign: 'center',
          borderRadius: 2,
          pb: 1,
          '&:hover .category-image': {
            transform: 'scale(1.05)',
          },
        }}
      >
        <Box
          sx={{
            aspectRatio: '1 / 1',
            overflow: 'hidden',
            borderRadius: 2,
            bgcolor: 'background.paper',
          }}
        >
          <Box
            component="img"
            className="category-image"
            src={category.image}
            alt={category.alt}
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
              transform: 'scale(1.02)',
              transition: 'transform 0.35s ease',
            }}
          />
        </Box>

        <Typography
          variant="subtitle1"
          sx={{
            mt: 1.5,
            fontWeight: 500,
            color: 'text.primary',
            letterSpacing: '0.02em',
          }}
        >
          {category.name}
        </Typography>
      </CardActionArea>
    </Card>
  )
}

export default CategoryCard
