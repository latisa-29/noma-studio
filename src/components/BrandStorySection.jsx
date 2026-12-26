import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { Box, Button, Container, Stack, Typography } from '@mui/material'

const DEFAULT_PARAGRAPHS = [
  'At NOMA Studio, we believe a beautiful home is more than just a place to live. It is a reflection of the moments, memories, and details that make life meaningful.',
  'Inspired by warm minimalism and Japandi aesthetics, we curate timeless pieces that bring balance, comfort, and quiet beauty into everyday living.',
]

function BrandStorySection({
  eyebrow = 'OUR STORY',
  title = 'A Little More Meaning in Every Space',
  paragraphs = DEFAULT_PARAGRAPHS,
  ctaLabel = 'Read our story',
  ctaHref = '#about',
  image = '/assets/brand-story-image.jpg',
  imageAlt = 'Framed NOMA Studio print beside a ceramic vase with olive branches and stoneware bowls',
}) {
  return (
    <Box
      component="section"
      id="about"
      aria-labelledby="brand-story-heading"
      sx={{
        py: { xs: 7, md: 10 },
        bgcolor: 'background.paper',
        borderTop: 1,
        borderBottom: 1,
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: { xs: 4, sm: 5, md: 7 },
            alignItems: 'center',
          }}
        >
          <Box
            sx={{
              overflow: 'hidden',
              borderRadius: 3,
              aspectRatio: '3 / 2',
              bgcolor: 'background.default',
            }}
          >
            <Box
              component="img"
              src={image}
              alt={imageAlt}
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                transform: 'scale(1.03)',
              }}
            />
          </Box>

          <Box sx={{ maxWidth: { md: 480 } }}>
            <Typography
              variant="overline"
              sx={{
                display: 'block',
                color: 'primary.main',
                fontWeight: 600,
                letterSpacing: '0.16em',
                mb: 1,
              }}
            >
              {eyebrow}
            </Typography>

            <Typography
              id="brand-story-heading"
              variant="h2"
              sx={{
                fontSize: { xs: '2rem', sm: '2.375rem', md: '2.75rem' },
                lineHeight: 1.12,
                color: 'text.primary',
                mb: 2.5,
              }}
            >
              {title}
            </Typography>

            <Stack spacing={2}>
              {paragraphs.map((text, index) => (
                <Typography
                  key={index}
                  variant="body1"
                  sx={{
                    color: 'text.secondary',
                    fontSize: { xs: '0.95rem', md: '1.025rem' },
                    lineHeight: 1.75,
                  }}
                >
                  {text}
                </Typography>
              ))}
            </Stack>

            {ctaLabel && (
              <Button
                variant="outlined"
                color="primary"
                href={ctaHref}
                endIcon={<ArrowForwardIcon />}
                sx={{
                  mt: 3.5,
                  px: 3,
                  py: 1,
                  borderRadius: 1,
                  '&:hover': {
                    bgcolor: 'primary.main',
                    color: 'primary.contrastText',
                    borderColor: 'primary.main',
                  },
                }}
              >
                {ctaLabel}
              </Button>
            )}
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default BrandStorySection
