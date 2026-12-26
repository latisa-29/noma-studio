import { useState } from 'react'
import CloseIcon from '@mui/icons-material/Close'
import MenuIcon from '@mui/icons-material/Menu'
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined'
import SearchIcon from '@mui/icons-material/Search'
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined'
import {
  AppBar,
  Badge,
  Box,
  Container,
  Divider,
  Drawer,
  IconButton,
  InputBase,
  Link,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
} from '@mui/material'

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Shop', href: '#shop' },
  { label: 'About', href: '#about' },
  { label: 'Journal', href: '#journal' },
  { label: 'Contact', href: '#contact' },
]

function Navbar({ cartCount = 0 }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const renderSearchField = (sx = {}) => (
    <Box
      component="form"
      onSubmit={(event) => event.preventDefault()}
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        px: 1.5,
        py: 0.5,
        bgcolor: 'background.paper',
        border: 1,
        borderColor: 'divider',
        borderRadius: 1,
        ...sx,
      }}
    >
      <SearchIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
      <InputBase
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
        placeholder="Search pieces..."
        inputProps={{ 'aria-label': 'Search products' }}
        sx={{ fontSize: '0.875rem', width: '100%' }}
      />
    </Box>
  )

  return (
    <>
      <AppBar
        position="sticky"
        color="inherit"
        elevation={0}
        sx={{
          bgcolor: 'background.default',
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar
            disableGutters
            sx={{
              minHeight: { xs: 64, md: 76 },
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <IconButton
                edge="start"
                aria-label="Open navigation menu"
                onClick={() => setMobileOpen(true)}
                sx={{ display: { md: 'none' }, color: 'text.primary' }}
              >
                <MenuIcon />
              </IconButton>

              <Link
                href="#home"
                underline="none"
                aria-label="NOMA Studio home"
                sx={{ display: 'inline-flex', alignItems: 'center' }}
              >
                <Box
                  component="img"
                  src="/assets/logo-noma-studio.png"
                  alt="NOMA Studio"
                  sx={{
                    height: { xs: 36, md: 44 },
                    width: 'auto',
                    display: 'block',
                    borderRadius: 1,
                  }}
                />
              </Link>
            </Box>

            <Box
              component="nav"
              aria-label="Primary navigation"
              sx={{
                display: { xs: 'none', md: 'flex' },
                alignItems: 'center',
                gap: 3.5,
              }}
            >
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  underline="none"
                  color="text.primary"
                  sx={{
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    letterSpacing: '0.04em',
                    transition: 'color 0.2s ease',
                    '&:hover': { color: 'primary.main' },
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {renderSearchField({
                display: { xs: 'none', sm: 'flex' },
                width: { sm: 180, md: 210 },
              })}

              <IconButton
                aria-label="Account"
                sx={{ color: 'text.primary' }}
              >
                <PersonOutlineOutlinedIcon />
              </IconButton>

              <IconButton
                aria-label="Shopping cart"
                sx={{ color: 'text.primary' }}
              >
                <Badge badgeContent={cartCount} showZero color="primary">
                  <ShoppingCartOutlinedIcon />
                </Badge>
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        sx={{
          display: { md: 'none' },
          '& .MuiDrawer-paper': {
            width: 280,
            bgcolor: 'background.default',
            p: 2,
          },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            mb: 2,
          }}
        >
          <Box
            component="img"
            src="/assets/logo-noma-studio.png"
            alt="NOMA Studio"
            sx={{ height: 36, width: 'auto', display: 'block', borderRadius: 1 }}
          />
          <IconButton
            aria-label="Close navigation menu"
            onClick={() => setMobileOpen(false)}
            sx={{ color: 'text.primary' }}
          >
            <CloseIcon />
          </IconButton>
        </Box>

        {renderSearchField({ mb: 2 })}

        <Divider />

        <List component="nav" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <ListItemButton
              key={item.label}
              component="a"
              href={item.href}
              onClick={() => setMobileOpen(false)}
              sx={{ borderRadius: 1 }}
            >
              <ListItemText
                primary={item.label}
                slotProps={{
                  primary: {
                    sx: { fontWeight: 500, letterSpacing: '0.03em' },
                  },
                }}
              />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
    </>
  )
}

export default Navbar
