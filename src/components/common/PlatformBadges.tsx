import { Avatar, Stack, Tooltip } from '@mui/material'
import type { OfferPlatform } from '../../types'

interface PlatformBadgesProps {
  platforms: OfferPlatform[]
}

const initials = (name: string) =>
  name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()

export const PlatformBadges = ({ platforms }: PlatformBadgesProps) => (
  <Stack direction="row" spacing={1}>
    {platforms.map((platform) => (
      <Tooltip key={platform.id} title={platform.name}>
        <Avatar
          sx={{
            bgcolor: platform.color,
            width: 28,
            height: 28,
            fontSize: '0.75rem',
          }}
        >
          {initials(platform.name)}
        </Avatar>
      </Tooltip>
    ))}
  </Stack>
)


