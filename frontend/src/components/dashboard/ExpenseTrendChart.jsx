import { Card, CardContent, Typography, useTheme } from '@mui/material';
import { LineChart } from '@mui/x-charts/LineChart';

export default function ExpenseTrendChart({ data = [] }) {
  const theme = useTheme();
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
          xAxis={[{
            scaleType: 'point',
            data: labels,
            tickLabelStyle: { fill: theme.palette.text.secondary },
          }]}
          yAxis={[{
            tickLabelStyle: { fill: theme.palette.text.secondary },
          }]}
          series={[{
            data: totals,
            label: 'Total expenses',
            color: theme.palette.primary.main,
            area: true,
          }]}
          margin={{ left: 60, right: 20, top: 20, bottom: 30 }}
          grid={{ horizontal: true }}
          sx={{
            '& .MuiChartsGrid-line': { stroke: theme.palette.divider },
            '& .MuiAreaElement-root': { fillOpacity: theme.palette.mode === 'dark' ? 0.16 : 0.12 },
          }}
        />
      </CardContent>
    </Card>
  );
}
