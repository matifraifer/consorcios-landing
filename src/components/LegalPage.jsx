import { Box, Container, Typography } from '@mui/material'
import { colors } from '../theme/tokens'

export default function LegalPage({ title, updatedAt, intro, sections }) {
  return (
    <Box sx={{ py: { xs: 8, md: 10 }, bgcolor: colors.surface }}>
      <Container maxWidth="md">
        <Typography sx={{
          fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.15em',
          textTransform: 'uppercase', color: colors.accent, mb: 2,
        }}>
          Legal
        </Typography>
        <Typography component="h1" sx={{
          fontSize: { xs: '1.8rem', md: '2.2rem' }, fontWeight: 800,
          color: colors.primary, letterSpacing: '-0.02em', lineHeight: 1.2, mb: 1,
        }}>
          {title}
        </Typography>
        <Typography sx={{ fontSize: '0.82rem', color: colors.textMuted, mb: 5 }}>
          Última actualización: {updatedAt}
        </Typography>

        <Typography sx={{ fontSize: '0.95rem', color: colors.text, lineHeight: 1.75, mb: 5 }}>
          {intro}
        </Typography>

        {sections.map(({ title: sectionTitle, body }) => (
          <Box key={sectionTitle} sx={{ mb: 4 }}>
            <Typography component="h2" sx={{
              fontSize: '1.05rem', fontWeight: 700, color: colors.primary, mb: 1,
            }}>
              {sectionTitle}
            </Typography>
            <Typography sx={{ fontSize: '0.9rem', color: colors.textMuted, lineHeight: 1.75 }}>
              {body}
            </Typography>
          </Box>
        ))}
      </Container>
    </Box>
  )
}
