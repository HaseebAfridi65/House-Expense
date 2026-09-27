import { Chip } from '@mui/material';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ScheduleRoundedIcon from '@mui/icons-material/ScheduleRounded';

export default function StatusChip({ status }) {
  const isPaid = status === 'paid';
  return (
    <Chip
      size="small"
      icon={isPaid ? <CheckCircleRoundedIcon sx={{ fontSize: 16 }} /> : <ScheduleRoundedIcon sx={{ fontSize: 16 }} />}
      label={isPaid ? 'Paid' : 'Pending'}
      sx={{
        bgcolor: isPaid ? 'success.light' : 'warning.light',
        color: isPaid ? 'success.dark' : 'warning.dark',
        '& .MuiChip-icon': { color: 'inherit' },
      }}
    />
  );
}
