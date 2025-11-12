import { Avatar, Box, Chip, Divider, List, ListItemAvatar, ListItemButton, ListItemText, Stack, Typography } from '@mui/material'
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined'
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined'
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined'
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined'
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined'
import type { Offer } from '../../types'
import usdIcon from '../../assets/usd.png'
import eurIcon from '../../assets/eur.png'
import rubIcon from '../../assets/rub.png'

export interface SidebarProps {
  offers: Offer[]
  selectedIds: string[]
  onSelectOffer: (id: string) => void
}

interface SidebarContentProps extends SidebarProps {
  onNavigate?: () => void
}

const menuItems = [
  { id: 'dashboard', label: 'Главная', icon: <DashboardOutlinedIcon fontSize="small" /> },
  { id: 'offers', label: 'Офферы', icon: <LocalOfferOutlinedIcon fontSize="small" />, active: true },
  { id: 'accounts', label: 'Аккаунты', icon: <AccountCircleOutlinedIcon fontSize="small" /> },
  { id: 'finance', label: 'Финансы', icon: <AccountBalanceWalletOutlinedIcon fontSize="small" /> },
]

const platforms = [
  { id: 'google', label: 'Google Ads' },
  { id: 'tiktok', label: 'Tiktok Ads' },
]

const currencies = [
  { code: 'USD', amount: '152,243', icon: usdIcon },
  { code: 'EUR', amount: '0', icon: eurIcon },
  { code: 'RUB', amount: '322,243', icon: rubIcon },
]

export const SidebarContent = ({ offers, selectedIds, onSelectOffer, onNavigate }: SidebarContentProps) => {
  const activeOfferId = selectedIds[0]

  return (
    <Stack spacing={3} sx={{ height: '100%' }}>
      <Stack spacing={0.5}>
        <Typography variant="h6" fontWeight={700} color="text.primary">
          adskill.
        </Typography>
      </Stack>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(96px, 1fr))',
          gap: 1.5,
        }}
      >
        {currencies.map((currency) => (
          <Box
            key={currency.code}
            sx={{
              borderRadius: '8px',
              py: 1.25,
              px: 1.25,
              flex: 1,
              backgroundColor: '#FFFFFF',
              border: (theme) => `1px solid ${theme.palette.divider}`,
              display: 'flex',
              flexDirection: 'column',
              gap: 0.5,
            }}
          >
            <Stack direction="row" spacing={0.75} alignItems="center">
              <Box
                component="img"
                src={currency.icon}
                alt={currency.code}
                sx={{ width: 20, height: 20, borderRadius: '50%', objectFit: 'cover' }}
              />
              <Typography variant="caption" color="text.secondary">
                {currency.code}
              </Typography>
            </Stack>
            <Typography variant="body2" fontWeight={700}>
              {currency.amount}
            </Typography>
          </Box>
        ))}
      </Box>

      <Stack spacing={3} sx={{ flexGrow: 1, minHeight: 0 }}>
        <Box>
          <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 1, mb: 1.5, display: 'block' }}>
            Основное меню
          </Typography>
          <Stack spacing={0.5}>
            {menuItems.map((item) => (
              <ListItemButton
                key={item.id}
                sx={{
                  borderRadius: 1,
                  px: 2,
                  py: 1.5,
                  alignItems: 'flex-start',
                  backgroundColor: item.active ? 'primary.light' : 'transparent',
                  color: item.active ? 'primary.main' : 'text.primary',
                  '&:hover': {
                    backgroundColor: item.active ? 'primary.light' : 'action.hover',
                  },
                }}
              >
                <ListItemAvatar sx={{ minWidth: 32 }}>
                  <Avatar
                    variant="rounded"
                    sx={{
                      width: 24,
                      height: 24,
                      bgcolor: item.active ? 'primary.main' : 'action.hover',
                      color: item.active ? '#fff' : 'text.primary',
                    }}
                  >
                    {item.icon}
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    variant: 'body2',
                    fontWeight: item.active ? 600 : 500,
                  }}
                />
              </ListItemButton>
            ))}
          </Stack>
        </Box>

        <Box>
          <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 1, mb: 1.5, display: 'block' }}>
            Рекламные площадки
          </Typography>
          <Stack spacing={1}>
            {platforms.map((platform) => (
              <Chip
                key={platform.id}
                label={platform.label}
                variant="outlined"
                sx={{
                  borderRadius: 1,
                  justifyContent: 'flex-start',
                  px: 1.5,
                  py: 1.25,
                  fontWeight: 500,
                }}
              />
            ))}
          </Stack>
        </Box>

        <Divider />

        <Box sx={{ flexGrow: 1, overflow: 'auto' }}>
          <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 1, mb: 1.5, display: 'block' }}>
            Офферы
          </Typography>
          <List disablePadding>
            {offers.map((offer) => {
              const isActive = activeOfferId === offer.id
              return (
                <ListItemButton
                  key={offer.id}
                  selected={isActive}
                  onClick={() => {
                    onSelectOffer(offer.id)
                    onNavigate?.()
                  }}
                  sx={{
                    borderRadius: 1,
                    mb: 1,
                    px: 1.5,
                    py: 1.25,
                    alignItems: 'center',
                    '&.Mui-selected': {
                      backgroundColor: 'primary.light',
                      '&:hover': {
                        backgroundColor: 'primary.light',
                      },
                    },
                  }}
                >
                  <ListItemAvatar sx={{ minWidth: 32 }}>
                    <Avatar
                      variant="rounded"
                      sx={{
                        width: 24,
                        height: 24,
                        bgcolor: isActive ? 'primary.main' : 'action.hover',
                        color: isActive ? '#fff' : 'text.primary',
                      }}
                    >
                      <LocalOfferOutlinedIcon fontSize="small" />
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={offer.name}
                    primaryTypographyProps={{
                      variant: 'body2',
                      fontWeight: isActive ? 600 : 500,
                    }}
                  />
                </ListItemButton>
              )
            })}
          </List>
        </Box>
      </Stack>

      <Divider />

      <Box
        sx={{
          borderRadius: 1,
          px: 2,
          py: 0.75,
          minHeight: 36,
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          color: 'error.main',
          backgroundColor: 'transparent',
        }}
      >
        <Avatar
          variant="rounded"
          sx={{
            width: 24,
            height: 24,
            bgcolor: 'error.main',
            color: '#fff',
          }}
        >
          <LogoutOutlinedIcon fontSize="small" />
        </Avatar>
        <Typography variant="body2" fontWeight={600}>
          Выйти
        </Typography>
      </Box>
    </Stack>
  )
}

export const Sidebar = ({ offers, selectedIds, onSelectOffer }: SidebarProps) => (
  <Box
    component="nav"
    sx={{
      width: { lg: 260, xl: 288 },
      minWidth: { lg: 260, xl: 288 },
      boxSizing: 'border-box',
      flexShrink: 0,
      bgcolor: '#FBFCFE',
      borderRight: (theme) => `1px solid ${theme.palette.divider}`,
      display: { xs: 'none', lg: 'flex' },
      flexDirection: 'column',
      p: 2.5,
      gap: 3,
    }}
  >
    <SidebarContent offers={offers} selectedIds={selectedIds} onSelectOffer={onSelectOffer} />
  </Box>
)

 