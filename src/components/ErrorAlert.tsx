import { Alert, AlertTitle, Button, Box } from '@mui/material';

interface ErrorAlertProps {
  message: string;
  onRetry?: () => void;
}

export default function ErrorAlert({ message, onRetry }: ErrorAlertProps) {
  return (
    <Box my={3}>
      <Alert
        severity="error"
        action={
          onRetry ? (
            <Button color="inherit" size="small" onClick={onRetry}>
              Повторить
            </Button>
          ) : undefined
        }
      >
        <AlertTitle>Ошибка</AlertTitle>
        {message}
      </Alert>
    </Box>
  );
}
