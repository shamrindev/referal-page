'use client';

import { styled, TextField } from '@mui/material';
import { tokens } from '@/shared/config/tokens';

export const SoftTextField = styled(TextField)({
  '& .MuiOutlinedInput-root': {
    borderRadius: 14,
    backgroundColor: tokens.grey.primary,
    '& fieldset': { border: 'none' },
  },
  // Высота 36px (8px паддинги + 20px строка) — как поля в Figma.
  '& .MuiOutlinedInput-input': {
    paddingTop: 8,
    paddingBottom: 8,
    fontSize: 14,
  },
});
