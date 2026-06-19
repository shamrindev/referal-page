'use client';

import logo from '@/shared/assets/logo.jpg';
import { tokens } from '@/shared/config/tokens';
import { BroadcastsIcon, RatingStarIcon } from '@/shared/ui/icons';
import {
  SaxActivityLinear,
  SaxChart2Linear,
  SaxProfile2UserLinear,
} from '@meysam213/iconsax-react';
import { Avatar, Badge, Box, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import type { ComponentType, SVGProps } from 'react';

/** Иконки iconsax — это inline-SVG, они наследуют `currentColor`, поэтому цвет задаётся через `color`. */
type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

interface NavItem {
  key: 'activity' | 'statistics' | 'broadcasts' | 'referrals';
  Icon: IconComponent;
  active?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { key: 'activity', Icon: SaxActivityLinear },
  { key: 'statistics', Icon: SaxChart2Linear },
  { key: 'broadcasts', Icon: BroadcastsIcon },
  { key: 'referrals', Icon: SaxProfile2UserLinear, active: true },
];

const ICON_SIZE = 24;

const HEADER_HEIGHT = 64;

export function AppSidebar() {
  const t = useTranslations('Sidebar');

  return (
    <Box
      component="nav"
      aria-label={t('primary')}
      sx={{
        width: 80,
        flexShrink: 0,
        bgcolor: tokens.white,
        display: { xs: 'none', md: 'flex' },
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Ячейка логотипа той же высоты, что и шапка, — чтобы линии разделителя совпадали. */}
      <Box
        sx={{
          height: HEADER_HEIGHT,
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Image src={logo} alt="ProRiski" priority style={{ height: 50, width: 'auto' }} />
      </Box>

      {/* Разделитель идёт ниже логотипа, поэтому никогда не пересекает ячейку логотипа. */}
      <Stack
        sx={{
          flex: 1,
          width: '100%',
          alignItems: 'center',
          py: 2,
          borderRight: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Stack sx={{ alignItems: 'center', gap: 2.5 }}>
          <Stack sx={{ alignItems: 'center', mb: 1, color: tokens.grey.dark }}>
            <RatingStarIcon width={22} height={22} />
            <Typography sx={{ fontSize: 12, color: tokens.black.secondary, fontWeight: 600 }}>
              4.5
            </Typography>
          </Stack>

          {NAV_ITEMS.map(({ key, Icon, active }) => (
            <Tooltip key={key} title={t(key)} placement="right">
              <IconButton
                aria-label={t(key)}
                aria-current={active ? 'page' : undefined}
                sx={{
                  p: 0,
                  color: active ? tokens.green.primary : tokens.grey.dark,
                  '&:hover': { bgcolor: 'transparent', color: tokens.black.secondary },
                }}
              >
                <Icon width={ICON_SIZE} height={ICON_SIZE} />
              </IconButton>
            </Tooltip>
          ))}
        </Stack>

        <Badge
          variant="dot"
          color="success"
          overlap="circular"
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          sx={{ mt: 'auto' }}
        >
          <Avatar
            sx={{ width: 36, height: 36, bgcolor: tokens.green.secondary, color: tokens.green.primary }}
          >
            {t('userName').trim().charAt(0).toUpperCase()}
          </Avatar>
        </Badge>
      </Stack>
    </Box>
  );
}
