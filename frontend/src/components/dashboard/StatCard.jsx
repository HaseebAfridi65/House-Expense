import { Card, CardContent, Box, Typography, Avatar } from '@mui/material';

export default function StatCard({ label, value, icon, tone = 'primary' }) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Avatar
          sx={{
            bgcolor: `${tone}.light`,
            color: `${tone}.dark`,
            width: 44,
            height: 44,
          }}
        >
          {icon}
        </Avatar>
        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography variant="body2" color="text.secondary" noWrap>
            {label}
          </Typography>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              overflowWrap: 'break-word',
              wordBreak: 'break-word',
              lineHeight: 1.2,
              fontSize: { xs: '1.15rem', sm: '1.35rem' },
            }}
          >
            {value}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
