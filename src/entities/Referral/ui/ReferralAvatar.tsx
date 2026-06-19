import { Avatar } from '@mui/material';
import { tokens } from '@/shared/config/tokens';

// MUI `Avatar` сам показывает children, когда `src` отсутствует или не загрузился,
// поэтому инициалы — устойчивый фолбэк при недоступной картинке.
export function ReferralAvatar({
  name,
  src,
  size = 36,
}: {
  name: string;
  src?: string | null;
  size?: number;
}) {
  const initial = name.trim().charAt(0).toUpperCase();
  return (
    <Avatar
      src={src ?? undefined}
      alt={name}
      sx={{
        width: size,
        height: size,
        bgcolor: tokens.green.secondary,
        color: tokens.green.primary,
        fontSize: Math.round(size * 0.42),
        fontWeight: 600,
      }}
    >
      {initial}
    </Avatar>
  );
}
