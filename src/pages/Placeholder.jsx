import { useTranslation } from 'react-i18next'
import { Box, Paper, Typography, Chip, Stack } from '@mui/material'
import ConstructionIcon from '@mui/icons-material/Construction'

// Temporary stub for modules that arrive in later build steps.
// `titleKey` is an i18n key (e.g. 'modules.employees.label').
export default function Placeholder({ titleKey, step }) {
  const { t } = useTranslation()
  const title = t(titleKey)

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        {title}
      </Typography>
      <Paper
        variant="outlined"
        sx={{
          p: 6,
          mt: 2,
          textAlign: 'center',
          borderStyle: 'dashed',
        }}
      >
        <Stack spacing={1.5} alignItems="center">
          <ConstructionIcon sx={{ fontSize: 48 }} color="disabled" />
          <Typography variant="h6">{t('common.comingSoon')}</Typography>
          <Typography variant="body2" color="text.secondary">
            {t('common.comingSoonDesc', { title })}
          </Typography>
          {step && <Chip size="small" label={t('common.buildStep', { step })} />}
        </Stack>
      </Paper>
    </Box>
  )
}
