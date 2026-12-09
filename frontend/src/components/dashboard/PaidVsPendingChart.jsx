import { Card, CardContent, Typography, useTheme } from '@mui/material';
import { PieChart } from '@mui/x-charts/PieChart';
import { formatCurrency } from '../../utils/currency';

export default function PaidVsPendingChart({ paid = 0, pending = 0 }) {
  const theme = useTheme();
  const data = [
    { id: 'paid', value: paid, label: 'Paid', color: theme.palette.success.main },
    { id: 'pending', value: pending, label: 'Pending', color: theme.palette.warning.main },
  ];

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
          Paid vs Pending
        </Typography>
        <PieChart
          height={260}
          sx={{
            '& .MuiChartsLegend-series text': { fill: theme.palette.text.secondary },
          }}
          series={[
            {
              data,
              innerRadius: 55,
              outerRadius: 100,
              paddingAngle: 2,
              cornerRadius: 4,
              valueFormatter: (item) => formatCurrency(item.value),
            },
          ]}
        />
      </CardContent>
    </Card>
  );
}
