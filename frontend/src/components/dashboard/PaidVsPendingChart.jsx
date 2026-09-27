import { Card, CardContent, Typography } from '@mui/material';
import { PieChart } from '@mui/x-charts/PieChart';
import { formatCurrency } from '../../utils/currency';

export default function PaidVsPendingChart({ paid = 0, pending = 0 }) {
  const data = [
    { id: 'paid', value: paid, label: 'Paid', color: '#16A34A' },
    { id: 'pending', value: pending, label: 'Pending', color: '#F59E0B' },
  ];

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
          Paid vs Pending
        </Typography>
        <PieChart
          height={260}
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
