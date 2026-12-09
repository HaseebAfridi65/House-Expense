import { Card, CardContent, Box, Typography, Avatar } from '@mui/material';

export default function StatCard({ label, value, icon, tone = 'primary' }) {
  return (
    <Card
      sx={{
        height: '100%',
        borderRadius: 3,
        borderColor: 'divider',
        transition: 'border-color 180ms ease, box-shadow 180ms ease, transform 180ms ease',
        '&:hover': {
          borderColor: `${tone}.light`,
          boxShadow: '0 10px 28px rgba(15, 23, 42, 0.06)',
          transform: 'translateY(-2px)',
        },
      }}
    >
      <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5 }}>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ fontWeight: 600, letterSpacing: '0.01em' }}
          >
            {label}
          </Typography>
          <Avatar
            variant="rounded"
            sx={{
              bgcolor: `${tone}.light`,
              color: `${tone}.dark`,
              width: 42,
              height: 42,
              borderRadius: 2,
              '& .MuiSvgIcon-root': { fontSize: 21 },
            }}
          >
            {icon}
          </Avatar>
        </Box>
        <Typography
          variant="h5"
          sx={{
            color: 'text.primary',
            fontWeight: 800,
            letterSpacing: '-0.035em',
            overflowWrap: 'anywhere',
            lineHeight: 1.2,
            fontSize: { xs: '1.2rem', sm: '1.4rem' },
          }}
        >
          {value}
        </Typography>
      </CardContent>
    </Card>
  );
}
