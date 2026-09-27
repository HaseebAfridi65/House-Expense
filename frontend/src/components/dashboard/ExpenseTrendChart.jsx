import { Card, CardContent, Typography } from '@mui/material';
import { LineChart } from '@mui/x-charts/LineChart';

export default function ExpenseTrendChart({ data = [] }) {
  const labels = data.map((d) => d.label);
  const totals = data.map((d) => d.total);

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
          Expense Trend
        </Typography>
        <LineChart
          height={260}
          xAxis={[{ scaleType: 'point', data: labels }]}
          series={[{ data: totals, label: 'Total expenses', color: '#2563EB', area: true }]}
          margin={{ left: 60, right: 20, top: 20, bottom: 30 }}
          grid={{ horizontal: true }}
        />
      </CardContent>
    </Card>
  );
}
