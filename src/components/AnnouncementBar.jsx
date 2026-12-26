import { useState } from 'react'
import CloseIcon from '@mui/icons-material/Close'
import { Box, Container, IconButton, Typography } from '@mui/material'

function AnnouncementBar() {
  const [visible, setVisible] = useState(true)

  if (!visible) return null

  return (
    <Box
      role="region"
      aria-label="Store announcement"
      sx={{
        bgcolor: 'primary.main',
        color: 'primary.contrastText',
        py: 0.75,
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
        }}
      >
        <Box sx={{ width: 28, display: { xs: 'none', sm: 'block' } }} />
        <Typography
          variant="body2"
          sx={{
            flex: 1,
            textAlign: 'center',
            fontSize: { xs: '0.75rem', sm: '0.8125rem' },
            letterSpacing: '0.03em',
          }}
        >
          Free shipping for orders over Rp 500.000
        </Typography>
        <IconButton
          size="small"
          color="inherit"
          aria-label="Close announcement"
          onClick={() => setVisible(false)}
          sx={{ p: 0.5 }}
        >
          <CloseIcon sx={{ fontSize: 16 }} />
        </IconButton>
      </Container>
    </Box>
  )
}

export default AnnouncementBar
