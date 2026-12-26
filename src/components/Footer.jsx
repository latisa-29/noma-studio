import { Box, Container, Divider, Link, Stack, Typography } from '@mui/material'
import { footerData } from '../data/nomaData'

function Footer({ data = footerData }) {
  const { brand, columns, copyright } = data

  return (
    <Box
      component="footer"
      id="contact"
      sx={{
        bgcolor: 'background.paper',
        borderTop: 1,
        borderColor: 'divider',
        pt: { xs: 6, md: 8 },
        pb: { xs: 4, md: 5 },
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: `1.5fr repeat(${columns.length}, 1fr)`,
            },
            gap: { xs: 4, md: 6 },
          }}
        >
          <Box sx={{ gridColumn: { sm: '1 / -1', md: 'auto' }, maxWidth: 340 }}>
            <Link
              href="#home"
              underline="none"
              aria-label={`${brand.name} home`}
              sx={{ display: 'inline-flex', alignItems: 'center', mb: 2 }}
            >
              <Box
                component="img"
                src={brand.logo}
                alt={brand.name}
                sx={{
                  height: 44,
                  width: 'auto',
                  display: 'block',
                  borderRadius: 1,
                }}
              />
            </Link>

            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                lineHeight: 1.75,
              }}
            >
              {brand.description}
            </Typography>
          </Box>

          {columns.map((column) => (
            <Box key={column.title}>
              <Typography
                variant="overline"
                sx={{
                  display: 'block',
                  color: 'text.primary',
                  fontWeight: 600,
                  letterSpacing: '0.14em',
                  mb: 1.75,
                }}
              >
                {column.title}
              </Typography>

              <Stack component="nav" aria-label={column.title} spacing={1.25}>
                {column.links.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    underline="none"
                    color="text.secondary"
                    sx={{
                      width: 'fit-content',
                      fontSize: '0.9rem',
                      transition: 'color 0.2s ease',
                      '&:hover': { color: 'primary.main' },
                    }}
                  >
                    {item.label}
                  </Link>
                ))}
              </Stack>
            </Box>
          ))}
        </Box>

        <Divider sx={{ my: { xs: 4, md: 5 } }} />

        <Typography
          variant="caption"
          sx={{
            display: 'block',
            color: 'text.secondary',
            textAlign: { xs: 'left', sm: 'center' },
          }}
        >
          {copyright}
        </Typography>
      </Container>
    </Box>
  )
}

export default Footer
