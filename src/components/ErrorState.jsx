import { Alert, Button, Stack } from '@mui/material';

export default function ErrorState({ message, onRetry }) {
  return (
    <Stack spacing={2}>
      <Alert severity="error">{message || 'Не удалось загрузить данные.'}</Alert>
      {onRetry && <Button variant="contained" onClick={onRetry} sx={{ alignSelf: 'flex-start' }}>Попробовать снова</Button>}
    </Stack>
  );
}
