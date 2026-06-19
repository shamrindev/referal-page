import { Snackbar } from '@mui/material';

// Единый тост подтверждения копирования: позиция фиксирована, текст задаёт вызывающий.
// Пара к useCopyToClipboard (хук намеренно без UI — фидбек рисует компонент).
export function CopyFeedbackSnackbar({ open, message }: { open: boolean; message: string }) {
  return (
    <Snackbar
      open={open}
      message={message}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    />
  );
}
