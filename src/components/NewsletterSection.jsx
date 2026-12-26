import { useState } from 'react'
import MailOutlineOutlinedIcon from '@mui/icons-material/MailOutlineOutlined'
import {
  Alert,
  Box,
  Button,
  Container,
  Stack,
  TextField,
  Typography,
} from '@mui/material'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function NewsletterSection({
  title = 'Join our newsletter',
  description = 'Get the latest updates, offers, and home living tips.',
  placeholder = 'Enter your email address',
  buttonLabel = 'Subscribe',
  onSubscribe,
}) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [subscribedEmail, setSubscribedEmail] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmed = email.trim()

    if (!trimmed) {
      setError('Please enter your email address.')
      setSubscribedEmail('')
      return
    }

    if (!EMAIL_REGEX.test(trimmed)) {
      setError('Please enter a valid email address.')
      setSubscribedEmail('')
      return
    }

    setError('')
    setSubscribedEmail(trimmed)
    setEmail('')
    onSubscribe?.(trimmed)
  }

  return (
    <Box
      component="section"
      id="newsletter"
      aria-labelledby="newsletter-heading"
      sx={{
        py: { xs: 5, md: 8 },
        bgcolor: 'background.default',
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 140px' },
            bgcolor: '#EAE5CF',
            borderRadius: 3,
            overflow: 'hidden',
            border: 1,
            borderColor: 'divider',
          }}
        >
          <Box
            sx={{
              px: { xs: 3, sm: 5, md: 7 },
              py: { xs: 4, sm: 5, md: 6 },
            }}
          >
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              alignItems={{ xs: 'flex-start', sm: 'center' }}
              spacing={{ xs: 1.5, sm: 2.5 }}
              sx={{ mb: 3 }}
            >
              <MailOutlineOutlinedIcon
                sx={{
                  fontSize: { xs: 34, sm: 42 },
                  color: 'primary.main',
                  flexShrink: 0,
                }}
              />

              <Box>
                <Typography
                  id="newsletter-heading"
                  variant="h2"
                  sx={{
                    fontSize: { xs: '1.75rem', sm: '2.125rem', md: '2.375rem' },
                    lineHeight: 1.15,
                    color: 'text.primary',
                  }}
                >
                  {title}
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    color: 'text.secondary',
                    fontSize: { xs: '0.9375rem', md: '1rem' },
                    mt: 0.5,
                  }}
                >
                  {description}
                </Typography>
              </Box>
            </Stack>

            <Box
              component="form"
              noValidate
              onSubmit={handleSubmit}
              sx={{ maxWidth: 560 }}
            >
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={1.5}
                alignItems={{ sm: 'flex-start' }}
              >
                <TextField
                  fullWidth
                  size="small"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    if (error) setError('')
                  }}
                  placeholder={placeholder}
                  error={Boolean(error)}
                  helperText={error || undefined}
                  slotProps={{
                    htmlInput: { 'aria-label': 'Email address' },
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      bgcolor: 'background.default',
                      borderRadius: 99,
                      px: 1,
                    },
                  }}
                />

                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  disableElevation
                  sx={{
                    height: 40,
                    px: 3.5,
                    borderRadius: 99,
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}
                >
                  {buttonLabel}
                </Button>
              </Stack>

              {subscribedEmail && (
                <Alert
                  severity="success"
                  sx={{
                    mt: 2,
                    borderRadius: 2,
                    bgcolor: 'rgba(85, 107, 79, 0.12)',
                    color: 'text.primary',
                    '& .MuiAlert-icon': { color: 'primary.main' },
                  }}
                >
                  Thank you for subscribing! Updates will be sent to{' '}
                  <strong>{subscribedEmail}</strong>.
                </Alert>
              )}
            </Box>
          </Box>

          <Box
            aria-hidden="true"
            sx={{
              display: { xs: 'none', md: 'block' },
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <Box
              component="img"
              src="/assets/newsletter-banner.jpg"
              alt=""
              sx={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: '675%',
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
              sx={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(90deg, #EAE5CF 0%, rgba(234, 229, 207, 0) 35%)',
              }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

export default NewsletterSection
