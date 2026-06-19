'use client';

import {
  holdPercent,
  levelShare,
  useReferralStats,
  type ReferralStats,
} from '@/entities/ReferralStats';
import { tokens } from '@/shared/config/tokens';
import { formatMoney } from '@/shared/lib/format';
import { useCopyToClipboard } from '@/shared/lib/useCopyToClipboard';
import { ErrorState } from '@/shared/ui/ErrorState';
import { QrIcon } from '@/shared/ui/icons';
import { ProgressBar } from '@/shared/ui/ProgressBar';
import {
  Box,
  Button,
  Card,
  Divider,
  IconButton,
  Skeleton,
  Snackbar,
  Stack,
  Typography,
} from '@mui/material';
import { useTranslations } from 'next-intl';

const VDivider = () => (
  <Divider orientation="vertical" flexItem sx={{ mx: 2.5, display: { xs: 'none', lg: 'block' } }} />
);

export function StatsOverview() {
  const t = useTranslations('Stats');
  const { data: stats, isLoading, isError, reload } = useReferralStats();

  return (
    <Card
      sx={{
        px: 2.5,
        py: 1.25,
        // Нижняя граница по высоте из дизайна, но не фиксированная: при переносе
        // строки карточка растёт, а не обрезает содержимое (Card прячет overflow).
        minHeight: 102,
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {isLoading ? (
        <StatsSkeleton />
      ) : isError || !stats ? (
        <ErrorState
          compact
          title={t('errorTitle')}
          onRetry={reload}
          retryLabel={t('retry')}
          sx={{ width: '100%', py: { xs: 1, md: 1.5 } }}
        />
      ) : (
        <StatsContent stats={stats} />
      )}
    </Card>
  );
}

function StatsContent({ stats }: { stats: ReferralStats }) {
  const t = useTranslations('Stats');
  const { copied, copy } = useCopyToClipboard();
  const { totalEarned, balance, hold, teamCount, levels, inviteLink } = stats;

  const percent = holdPercent(hold);
  const maxLevel = Math.max(...levels.map((level) => level.count));

  return (
    <Box
      sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'stretch', rowGap: 2, width: '100%' }}
    >
      <Snackbar
        open={copied}
        message={t('qrCopied')}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
      <Stack
        spacing={0.25}
        sx={{ px: { xs: 0, lg: 0.5 }, justifyContent: 'center', minWidth: 170 }}
      >
        <Typography variant="statLabel">{t('earnedTotal')}</Typography>
        <Typography
          sx={{ color: tokens.green.primary, fontSize: 28, fontWeight: 400, lineHeight: 1.1 }}
        >
          {formatMoney(totalEarned)}
        </Typography>
      </Stack>

      <VDivider />

      <Stack direction="row" spacing={2} sx={{ alignItems: 'center', minWidth: 200 }}>
        <Stack spacing={0.25} sx={{ justifyContent: 'center' }}>
          <Typography variant="statLabel">{t('balance')}</Typography>
          {/* Баланс по дизайну — Body / Font-XS (16), Regular. */}
          <Typography
            sx={{ color: tokens.green.primary, fontSize: 16, fontWeight: 400, lineHeight: 1.1 }}
          >
            {formatMoney(balance)}
          </Typography>
          <Typography variant="statCaption" sx={{ color: tokens.grey.icon }}>
            {t('canSpendOnPro')}
          </Typography>
        </Stack>
        <Button
          sx={{
            minWidth: 0,
            px: 2,
            py: 0.75,
            fontSize: 15,
            color: tokens.black.primary,
            bgcolor: 'action.hover',
            borderRadius: 1,
            whiteSpace: 'nowrap',
            '&:hover': { bgcolor: 'action.selected' },
          }}
        >
          {t('pay')}
        </Button>
      </Stack>

      <VDivider />

      <Stack spacing={0.75} sx={{ justifyContent: 'center', width: 220 }}>
        <Typography variant="statLabel">{t('hold', { days: hold.days })}</Typography>
        <ProgressBar
          value={percent}
          trackColor={tokens.progress.track}
          barColor={tokens.green.primary}
        />
        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="statCaption">
            {formatMoney(hold.current)} {t('of')} {formatMoney(hold.target)}
          </Typography>
          <Typography sx={{ color: tokens.green.primary, fontWeight: 600, fontSize: 13 }}>
            {percent}%
          </Typography>
        </Stack>
      </Stack>

      {/* Правый кластер: team / QR / уровни, прижат к правому краю на десктопе. */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'stretch',
          ml: { lg: 'auto' },
          rowGap: 2,
          flexWrap: 'wrap',
        }}
      >
        <Stack sx={{ alignItems: 'center', justifyContent: 'center', px: 1.5, minWidth: 84 }}>
          <Typography sx={{ fontSize: 30, fontWeight: 700, lineHeight: 1.1 }}>
            +{teamCount}
          </Typography>
          <Typography variant="statCaption">{t('team')}</Typography>
        </Stack>

        {/* QR — копирует ссылку-приглашение и показывает короткое уведомление. */}
        <Stack sx={{ justifyContent: 'center', px: 1 }}>
          <IconButton
            aria-label={t('showQr')}
            onClick={() => copy(inviteLink)}
            sx={{
              bgcolor: tokens.grey.primary,
              borderRadius: 1.5,
              width: 52,
              height: 52,
              '&:hover': { bgcolor: tokens.border },
            }}
          >
            <QrIcon width={32} height={32} />
          </IconButton>
        </Stack>

        <VDivider />

        {/* Уровни: бар сверху, подпись линии снизу (по дизайну). Линия 1 — в
            фирменном зелёном, более глубокие линии — чёрным. */}
        <Stack spacing={0.75} sx={{ justifyContent: 'center', px: 2.5, minWidth: 188 }}>
          {levels.map((lvl) => {
            const isPrimary = lvl.level === 1;
            return (
              <Stack key={lvl.level} spacing={0.25}>
                <ProgressBar
                  value={levelShare(lvl.count, maxLevel)}
                  trackColor={isPrimary ? tokens.progress.track : tokens.progress.trackInk}
                  barColor={isPrimary ? tokens.green.primary : tokens.black.primary}
                  height={6}
                />
                <Stack
                  direction="row"
                  spacing={1.5}
                  sx={{ justifyContent: 'space-between', alignItems: 'center' }}
                >
                  <Typography variant="statCaption" sx={{ whiteSpace: 'nowrap' }}>
                    {t('level', { n: lvl.level })}
                  </Typography>
                  <Typography
                    sx={{
                      color: isPrimary ? tokens.green.primary : tokens.black.primary,
                      fontWeight: 600,
                      fontSize: 13,
                    }}
                  >
                    +{lvl.count}
                  </Typography>
                </Stack>
              </Stack>
            );
          })}
        </Stack>
      </Box>
    </Box>
  );
}

function StatsSkeleton() {
  return (
    <Stack
      direction="row"
      spacing={3}
      sx={{ alignItems: 'center', width: '100%', flexWrap: 'wrap', rowGap: 2 }}
    >
      <Skeleton variant="rounded" width={150} height={44} />
      <Skeleton variant="rounded" width={180} height={56} />
      <Skeleton variant="rounded" height={40} sx={{ flex: 1, minWidth: 200 }} />
      <Skeleton variant="rounded" width={52} height={52} />
      <Skeleton variant="rounded" width={200} height={44} />
    </Stack>
  );
}
