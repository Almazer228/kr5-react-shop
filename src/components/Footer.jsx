import { Box, Container, Typography } from '@mui/material';

export default function Footer() {
  return (
    <Box component="footer" className="site-footer">
      <Container maxWidth="lg" className="footer-content">
        <Typography variant="body2">© 2026 New-Balance — учебный проект</Typography>
        <Typography variant="caption" color="text.secondary">Фронтенд и бэкенд разработка · КР №5 · React + Vite</Typography>
      </Container>
    </Box>
  );
}
