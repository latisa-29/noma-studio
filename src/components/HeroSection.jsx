import { useState } from 'react'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { Box, Button, Container, Stack, Typography } from '@mui/material'

const SLIDE_COUNT = 3

function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0)

  return (
    <Box
      component="section"
      aria-label="Hero showcase"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        minHeight: { xs: 480, sm: 540, md: 620 },
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        bgcolor: 'background.paper',
      }}
    >
      <Box
        component="img"
        src="/assets/hero-living-room.jpg"
        alt="Sunlit living room styled with cream sofa, olive cushions, and warm oak furniture"
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: { xs: '72% center', sm: '62% center', md: 'center' },
          transform: 'scale(1.02)',
        }}
      />

      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          background: {
            xs: 'linear-gradient(180deg, rgba(250, 246, 240, 0.9) 0%, rgba(250, 246, 240, 0.78) 58%, rgba(250, 246, 240, 0.48) 100%)',
            md: 'linear-gradient(90deg, rgba(250, 246, 240, 0.94) 0%, rgba(250, 246, 240, 0.78) 44%, rgba(250, 246, 240, 0.14) 78%, rgba(250, 246, 240, 0) 100%)',
          },
        }}
      />

      <Container
        maxWidth="lg"
        sx={{
          position: 'relative',
          zIndex: 1,
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          py: { xs: 7, sm: 9, md: 10 },
        }}
      >
        <Box sx={{ maxWidth: { xs: '100%', sm: 480, md: 520 } }}>
          <Typography
            variant="overline"
            sx={{
              display: 'block',
              color: 'primary.main',
              fontWeight: 600,
              letterSpacing: '0.18em',
              mb: 1.5,
            }}
          >
            LIVE BEAUTIFULLY
          </Typography>

          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.5rem', sm: '3.25rem', md: '4rem' },
              lineHeight: 1.08,
              color: 'text.primary',
              mb: 2,
            }}
          >
            Make room for better living
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: 'text.secondary',
              fontSize: { xs: '0.95rem', md: '1.05rem' },
              lineHeight: 1.7,
              maxWidth: 440,
              mb: 3.5,
            }}
          >
            Thoughtfully crafted furniture, lighting, and tactile objects designed
            to bring quiet warmth to everyday spaces.
          </Typography>

          <Button
            variant="contained"
            color="primary"
            disableElevation
            href="#shop"
            endIcon={<ArrowForwardIcon />}
            sx={{
              px: 3.5,
              py: 1.25,
              borderRadius: 1,
              letterSpacing: '0.02em',
            }}
          >
            Explore collection
          </Button>
        </Box>
      </Container>

      <Stack
        direction="row"
        spacing={1}
        justifyContent="center"
        sx={{ position: 'relative', zIndex: 1, pb: { xs: 3, md: 4 } }}
      >
        {Array.from({ length: SLIDE_COUNT }, (_, index) => {
          const isActive = activeSlide === index
          return (
            <Box
              key={index}
              component="button"
              type="button"
              aria-label={`Slide ${index + 1}`}
              aria-pressed={isActive}
              onClick={() => setActiveSlide(index)}
              sx={{
                width: isActive ? 28 : 8,
                height: 8,
                p: 0,
                border: 0,
                borderRadius: 99,
                cursor: 'pointer',
                bgcolor: isActive ? 'primary.main' : 'rgba(43, 42, 39, 0.28)',
                transition: 'all 0.25s ease',
                '&:focus-visible': {
                  outline: '2px solid',
                  outlineColor: 'primary.main',
                  outlineOffset: 2,
                },
              }}
            />
          )
        })}
      </Stack>
    </Box>
  )
}

export default HeroSection
