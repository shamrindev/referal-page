import { tokens } from '@/shared/config/tokens';
import { Badge } from '@/shared/ui/Badge';

// Геометрия — из общего Badge; `minWidth` не даёт однозначному числу схлопнуться уже остальных.
export function MonthsBadge({ count }: { count: number }) {
  return (
    <Badge color={tokens.black.primary} bgcolor={tokens.grey.primary} minWidth={34}>
      {count}
    </Badge>
  );
}
