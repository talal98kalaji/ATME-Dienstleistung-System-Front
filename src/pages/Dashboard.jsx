import { useSelector } from 'react-redux'
import { Link as RouterLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
} from '@mui/material'
import PeopleIcon from '@mui/icons-material/People'
import BusinessIcon from '@mui/icons-material/Business'
import WorkIcon from '@mui/icons-material/Work'
import PlaceIcon from '@mui/icons-material/Place'
import ChatIcon from '@mui/icons-material/Chat'
import { selectCurrentUser } from '../features/auth/authSlice'
import { displayName } from '../features/auth/roles'
import { USER_TYPE_LABELS, LEVEL_LABELS, labelFor } from '../constants/enums'

const modules = [
  { key: 'employees', to: '/employees', icon: <PeopleIcon fontSize="large" color="primary" /> },
  { key: 'customers', to: '/customers', icon: <BusinessIcon fontSize="large" color="primary" /> },
  { key: 'projects', to: '/projects', icon: <WorkIcon fontSize="large" color="primary" /> },
  { key: 'operations', to: '/operations', icon: <PlaceIcon fontSize="large" color="primary" /> },
  { key: 'chat', to: '/chat', icon: <ChatIcon fontSize="large" color="primary" /> },
]

export default function Dashboard() {
  const { t } = useTranslation()
  const user = useSelector(selectCurrentUser)

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        {t('dashboard.welcome', { name: displayName(user) })}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        {t('dashboard.subtitle')}
      </Typography>

      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="subtitle2" color="text.secondary" gutterBottom>
            {t('dashboard.account')}
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
            <Chip label={`@${user?.username}`} />
            {user?.user_type && (
              <Chip
                color="primary"
                variant="outlined"
                label={labelFor(USER_TYPE_LABELS, user.user_type)}
              />
            )}
            {user?.level && (
              <Chip
                color="secondary"
                variant="outlined"
                label={labelFor(LEVEL_LABELS, user.level)}
              />
            )}
            {user?.is_superuser && <Chip color="error" label={t('dashboard.superuser')} />}
            {user?.is_staff && !user?.is_superuser && (
              <Chip color="warning" label={t('dashboard.staff')} />
            )}
            {user?.is_active === false && (
              <Chip color="default" label={t('dashboard.inactive')} />
            )}
          </Stack>
        </CardContent>
      </Card>

      <Typography variant="subtitle1" sx={{ mb: 1.5 }}>
        {t('dashboard.modulesTitle')}
      </Typography>
      <Grid container spacing={2}>
        {modules.map((m) => (
          <Grid key={m.to} item xs={12} sm={6} md={4}>
            <Card sx={{ height: '100%' }}>
              <CardActionArea
                component={RouterLink}
                to={m.to}
                sx={{ height: '100%', p: 1 }}
              >
                <CardContent>
                  <Stack direction="row" spacing={2} alignItems="center">
                    {m.icon}
                    <Box>
                      <Typography variant="h6">{t(`modules.${m.key}.label`)}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {t(`modules.${m.key}.desc`)}
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}
