import { Button, Container, Paper, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <Container maxWidth="md" className="page-container">
      <Paper className="not-found-panel" elevation={0}>
        <Typography className="not-found-code">404</Typography>
        <Typography variant="h2" component="h1">Страница не найдена</Typography>
        <Typography color="text.secondary">Возможно, адрес введён неправильно или такой страницы не существует.</Typography>
        <Button component={Link} to="/" variant="contained" sx={{ mt: 1, alignSelf: 'flex-start' }}>Вернуться на главную</Button>
      </Paper>
    </Container>
  );
}
