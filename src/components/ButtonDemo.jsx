import { useState } from 'react'
import { Box, Button, Stack, Typography } from '@mui/material'

function ButtonDemo() {
  const [lastAction, setLastAction] = useState('Belum ada tombol yang diklik')
  const [clickCount, setClickCount] = useState(0)

  const handleButtonClick = (variantLabel) => {
    setClickCount((prev) => prev + 1)
    setLastAction(`Tombol ${variantLabel} diklik`)
  }

  return (
    <Box
      sx={{
        maxWidth: 640,
        mx: 'auto',
        my: 6,
        p: 4,
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Typography variant="h5" component="h1" gutterBottom>
        MUI Button Demo
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Contoh penggunaan komponen Button Material UI dengan varian contained,
        outlined, text, handler onClick, dan prop disabled.
      </Typography>

      <Stack spacing={3}>
        <Box>
          <Typography variant="subtitle2" gutterBottom>
            Tombol Aktif (onClick)
          </Typography>
          <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
            <Button
              variant="contained"
              onClick={() => handleButtonClick('Contained')}
            >
              Contained
            </Button>
            <Button
              variant="outlined"
              onClick={() => handleButtonClick('Outlined')}
            >
              Outlined
            </Button>
            <Button
              variant="text"
              onClick={() => handleButtonClick('Text')}
            >
              Text
            </Button>
          </Stack>
        </Box>

        <Box>
          <Typography variant="subtitle2" gutterBottom>
            Tombol Disabled
          </Typography>
          <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
            <Button variant="contained" disabled>
              Contained Disabled
            </Button>
            <Button variant="outlined" disabled>
              Outlined Disabled
            </Button>
            <Button variant="text" disabled>
              Text Disabled
            </Button>
          </Stack>
        </Box>

        <Typography variant="body2" color="primary">
          Status: {lastAction} (Total klik: {clickCount})
        </Typography>
      </Stack>
    </Box>
  )
}

export default ButtonDemo
