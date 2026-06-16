import { Link as RouterLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Box, Button, Typography, Stack } from '@mui/material'

export default function NotFound() {
  const { t } = useTranslation()

  return (
    <Box
      sx={{
        minHeight: '100dvh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      <Stack spacing={2} alignItems="center">
        <Typography variant="h2" fontWeight={800} color="primary">
          404
        </Typography>
        <Typography variant="h6">{t('common.notFoundTitle')}</Typography>
        <Button component={RouterLink} to="/" variant="contained">
          {t('common.backHome')}
        </Button>
      </Stack>
    </Box>
  )
}
