import {
  Avatar,
  Badge,
  Box,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
  alpha,
} from '@mui/material'
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined'
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined'
import MenuRoundedIcon from '@mui/icons-material/MenuRounded'

interface TopBarProps {
  userName: string
  onMenuClick?: () => void
}

export const TopBar = ({ userName, onMenuClick }: TopBarProps) => (
  <Box
    sx={{
      px: { xs: 1.5, lg: 4 },
      py: { xs: 1.75, md: 2.5 },
      borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
      backgroundColor: '#FFFFFF',
      position: 'sticky',
      top: 0,
      zIndex: (theme) => theme.zIndex.appBar,
    }}
  >
    <Stack
      direction="row"
      alignItems={{ xs: 'flex-start', md: 'center' }}
      justifyContent="space-between"
      spacing={{ xs: 1.5, md: 2 }}
      sx={{ flexWrap: 'wrap', rowGap: { xs: 1.5, md: 0 } }}
    >
      <Stack direction="row" spacing={{ xs: 1.5, sm: 2 }} alignItems="center">
        <IconButton
          onClick={onMenuClick}
          sx={{
            display: { xs: 'inline-flex', md: 'none' },
          }}
        >
          <MenuRoundedIcon />
        </IconButton>
        <Avatar
          sx={{
            width: { xs: 40, sm: 48 },
            height: { xs: 40, sm: 48 },
            background: (theme) => alpha(theme.palette.primary.main, 0.12),
            color: 'primary.main',
            fontWeight: 600,
          }}
        >
          {userName.charAt(0)}
        </Avatar>
        <Stack spacing={0.5}>
          <Typography variant="subtitle2" color="text.secondary">
            Сергей, добро пожаловать!
          </Typography>
        </Stack>
      </Stack>

      <Stack
        direction="row"
        spacing={1.5}
        alignItems="center"
        sx={{
          flexWrap: 'wrap',
          justifyContent: { xs: 'flex-start', md: 'flex-end' },
          columnGap: 1.5,
          rowGap: 1,
          flex: { xs: '1 1 100%', md: '0 0 auto' },
        }}
      >
        <TextField
          placeholder="Поиск"
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchOutlinedIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
          sx={{
            minWidth: { xs: '100%', sm: 200 },
            maxWidth: { xs: '100%', md: 260 },
            '& .MuiInputBase-root': {
              borderRadius: 1,
              backgroundColor: '#F5F6FA',
            },
            '& .MuiInputBase-input': {
              pl: 1,
            },
            '& .MuiSvgIcon-root': {
              color: 'text.secondary',
            },
          }}
        />
        <IconButton size="small" sx={{ width: 36, height: 36 }}>
          <Badge color="error" variant="dot">
            <NotificationsNoneOutlinedIcon />
          </Badge>
        </IconButton>
      </Stack>
    </Stack>
  </Box>
)


