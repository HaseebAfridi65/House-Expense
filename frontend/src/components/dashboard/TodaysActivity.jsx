import { Card, CardContent, Typography, Grid, Box } from '@mui/material';
import { formatCurrency } from '../../utils/currency';

export default function TodaysActivity({ data }) {
  const rows = [
    { label: 'Expenses Today', value: data?.expensesToday ?? 0 },
    { label: 'Amount Today', value: formatCurrency(data?.amountToday) },
    { label: 'Payments Today', value: formatCurrency(data?.paymentsTodayAmount) },
    { label: 'Pending Added Today', value: data?.pendingAddedToday ?? 0 },
  ];

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
          Today&apos;s Activity
        </Typography>
        <Grid container spacing={2}>
          {rows.map((row) => (
            <Grid item xs={6} key={row.label}>
              <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: 'background.default' }}>
                <Typography variant="caption" color="text.secondary">
                  {row.label}
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                  {row.value}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card>
  );
}
