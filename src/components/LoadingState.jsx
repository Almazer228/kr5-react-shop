import { Box, CircularProgress, Typography } from '@mui/material';

export default function LoadingState({ label = 'Загрузка...' }) {
  return (
    <Box className="state-panel" role="status" aria-live="polite">
      <CircularProgress color="primary" />
      <Typography color="text.secondary">{label}</Typography>
    </Box>
  );
}
