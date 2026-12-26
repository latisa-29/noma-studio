import { createTheme } from '@mui/material/styles'

const serifFont = "'Cormorant Garamond', Georgia, serif"
const sansFont = "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif"

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#556B4F',
      light: '#738A6C',
      dark: '#3E5039',
      contrastText: '#FAF6F0',
    },
    secondary: {
      main: '#B89F86',
      light: '#CEBBA7',
      dark: '#8C735B',
      contrastText: '#2B2A27',
    },
    background: {
      default: '#FAF6F0',
      paper: '#F0E9DE',
    },
    text: {
      primary: '#2B2A27',
      secondary: '#6B665D',
    },
    divider: '#E5DBC9',
  },
  shape: {
    borderRadius: 4,
  },
  typography: {
    fontFamily: sansFont,
    h1: { fontFamily: serifFont, fontWeight: 500 },
    h2: { fontFamily: serifFont, fontWeight: 500 },
    h3: { fontFamily: serifFont, fontWeight: 500 },
    h4: { fontFamily: serifFont, fontWeight: 500 },
    button: {
      textTransform: 'none',
      fontWeight: 500,
    },
  },
})

export default theme
