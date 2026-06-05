import { Box, Paper, Typography, Chip, Stack } from '@mui/material'
import ConstructionIcon from '@mui/icons-material/Construction'

// Temporary stub for modules that arrive in later build steps.
export default function Placeholder({ title, step }) {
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
          <Typography variant="h6">Coming soon</Typography>
          <Typography variant="body2" color="text.secondary">
            The {title} module will be built next.
          </Typography>
          {step && <Chip size="small" label={`Build step ${step}`} />}
        </Stack>
      </Paper>
    </Box>
  )
}
