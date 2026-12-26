import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { Box, Button, Container, Typography } from '@mui/material'

function PromoBanner({
  eyebrow = 'SPECIAL OFFER',
  title = 'Up to 50% Off',
  description = 'Refresh your home with our exclusive sale.',
  ctaLabel = 'Shop the sale',
  ctaHref = '#shop',
  image = '/assets/promo-sale-banner.jpg',
  imageAlt = 'Olive branches in a clear glass vase against a warm beige wall',
}) {
  return (
    <Box
      component="section"
      id="promo"
      aria-labelledby="promo-heading"
      sx={{
        py: { xs: 4, md: 7 },
        bgcolor: 'background.default',
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1.15fr 1fr' },
            alignItems: 'stretch',
            bgcolor: '#EFE0D0',
            borderRadius: 3,
            overflow: 'hidden',
            minHeight: { md: 280 },
          }}
        >
          <Box
            sx={{
              px: { xs: 3, sm: 5, md: 7 },
              py: { xs: 3.5, sm: 4.5, md: 6 },
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'flex-start',
            }}
          >
            <Typography
              variant="overline"
              sx={{
                color: 'primary.main',
                fontWeight: 600,
                letterSpacing: '0.16em',
                mb: 0.75,
              }}
            >
              {eyebrow}
            </Typography>

            <Typography
              id="promo-heading"
              variant="h2"
              sx={{
                fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
                lineHeight: 1.08,
                color: 'text.primary',
                mb: 1.25,
              }}
            >
              {title}
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: 'text.secondary',
                fontSize: { xs: '0.95rem', md: '1.05rem' },
                lineHeight: 1.65,
                maxWidth: 400,
                mb: 3,
              }}
            >
              {description}
            </Typography>

            <Button
              variant="contained"
              color="primary"
              disableElevation
              href={ctaHref}
              endIcon={<ArrowForwardIcon />}
              sx={{
                px: 3.25,
                py: 1.1,
                borderRadius: 99,
                letterSpacing: '0.02em',
              }}
            >
              {ctaLabel}
            </Button>
          </Box>

          <Box
            sx={{
              position: 'relative',
              overflow: 'hidden',
              minHeight: { xs: 170, sm: 200, md: 'auto' },
            }}
          >
            <Box
              component="img"
              src={image}
              alt={imageAlt}
              sx={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: '268%',
                maxWidth: 'none',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'right center',
                transform: 'scale(1.03)',
                transformOrigin: 'right center',
                display: 'block',
              }}
            />

            <Box
              aria-hidden="true"
              sx={{
                position: 'absolute',
                inset: 0,
                background: {
                  xs: 'linear-gradient(180deg, #EFE0D0 0%, rgba(239, 224, 208, 0.45) 22%, rgba(239, 224, 208, 0) 48%)',
                  md: 'linear-gradient(90deg, #EFE0D0 0%, rgba(239, 224, 208, 0.65) 18%, rgba(239, 224, 208, 0) 48%)',
                },
              }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default PromoBanner
