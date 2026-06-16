import { useTranslation } from 'react-i18next'
import { Box, ButtonBase } from '@mui/material'

const LANGS = ['de', 'en']

// Minimal "DE / EN" inline toggle. i18next owns + persists the language (see
// src/i18n/index.js). `onDark` adapts colours for dark backgrounds.
export default function LanguageSwitcher({ onDark = false }) {
  const { i18n } = useTranslation()
  const current = (i18n.resolvedLanguage || i18n.language || 'de').split('-')[0]

  const idle = onDark ? 'rgba(255,255,255,0.6)' : 'text.secondary'
  const active = onDark ? '#fff' : 'text.primary'

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', fontSize: 14 }}>
      {LANGS.map((lng, i) => (
        <Box key={lng} sx={{ display: 'flex', alignItems: 'center' }}>
          {i > 0 && (
            <Box component="span" sx={{ color: idle, mx: 0.5 }}>
              /
            </Box>
          )}
          <ButtonBase
            onClick={() => i18n.changeLanguage(lng)}
            aria-label={lng.toUpperCase()}
            sx={{
              color: lng === current ? active : idle,
              fontWeight: lng === current ? 700 : 500,
              fontFamily: 'inherit',
              px: 0.25,
              borderRadius: 1,
            }}
          >
            {lng.toUpperCase()}
          </ButtonBase>
        </Box>
      ))}
    </Box>
  )
}
