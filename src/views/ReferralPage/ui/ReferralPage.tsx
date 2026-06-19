import { ReferralStoreProvider } from '@/entities/Referral';
import { ReferralStatsProvider } from '@/entities/ReferralStats';
import { FIXED_SHELL_MEDIA } from '@/shared/config/layout';
import { tokens } from '@/shared/config/tokens';
import { AppHeader } from '@/widgets/AppHeader';
import { AppSidebar } from '@/widgets/AppSidebar';
import { Box, Card, Stack } from '@mui/material';
import { StatsOverview } from './stats/StatsOverview';
import { ReferralsTable } from './table/ReferralsTable';
import { ReferralToolbar } from './toolbar/ReferralToolbar';

export function ReferralPage() {
  return (
    <ReferralStatsProvider>
      <ReferralStoreProvider>
        <ReferralPageLayout />
      </ReferralStoreProvider>
    </ReferralStatsProvider>
  );
}

function ReferralPageLayout() {
  return (
    <Box
      sx={{
        display: 'flex',
        position: 'relative',
        minHeight: '100vh',
        bgcolor: tokens.background,
        [FIXED_SHELL_MEDIA]: { height: '100vh', overflow: 'hidden' },
      }}
    >
      <AppSidebar />
      <Box
        sx={{
          flex: 1,
          minWidth: 0,
          minHeight: 0,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <AppHeader />
        <Box
          component="main"
          sx={{
            flex: 1,
            minWidth: 0,
            minHeight: 0,
            px: { xs: 2, md: 3 },
            pt: { xs: 2, md: 1.75 },
            pb: { xs: 2, md: 3 },
            display: 'flex',
            flexDirection: 'column',
            [FIXED_SHELL_MEDIA]: { overflow: 'hidden' },
          }}
        >
          <Stack spacing={{ xs: 2, md: 2.5 }} sx={{ flex: 1, minHeight: 0 }}>
            <Box sx={{ flexShrink: 0 }}>
              <StatsOverview />
            </Box>
            <Card
              sx={{
                px: { xs: 2, md: 3 },
                py: { xs: 2, md: 2 },
                [FIXED_SHELL_MEDIA]: {
                  display: 'flex',
                  flexDirection: 'column',
                  flex: 1,
                  minHeight: 0,
                },
              }}
            >
              <Stack spacing={3} sx={{ flex: 1, minHeight: 0 }}>
                <ReferralToolbar />
                <ReferralsTable />
              </Stack>
            </Card>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
