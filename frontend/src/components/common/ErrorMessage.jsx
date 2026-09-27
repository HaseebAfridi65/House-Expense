import { Alert, Button, Box } from '@mui/material';

export default function ErrorMessage({
  message = 'Unable to load expenses. Please try again.',
  onRetry,
}) {
  return (
    <Alert
      severity="error"
      action={
        onRetry ? (
          <Button color="inherit" size="small" onClick={onRetry}>
            Retry
          </Button>
        ) : undefined
      }
      sx={{ borderRadius: 2 }}
    >
      <Box>{message}</Box>
    </Alert>
  );
}
