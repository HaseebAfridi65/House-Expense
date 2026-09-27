import { useState } from 'react';
import { Box, ToggleButtonGroup, ToggleButton, Stack } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';

const presets = [
  { value: 'all', label: 'All time' },
  { value: 'today', label: 'Today' },
  { value: 'week', label: 'This week' },
  { value: 'month', label: 'This month' },
  { value: 'custom', label: 'Custom' },
];

// Emits { preset, from, to } (ISO date strings, or null) whenever the
// selection changes so the parent can pass it straight into the API filters.
export default function DateRangeFilter({ value, onChange }) {
  const [customFrom, setCustomFrom] = useState(value?.from ? dayjs(value.from) : null);
  const [customTo, setCustomTo] = useState(value?.to ? dayjs(value.to) : null);

  function handlePreset(_e, preset) {
    if (!preset) return;

    if (preset === 'all') {
      onChange({ preset, from: null, to: null });
      return;
    }
    if (preset === 'today') {
      const today = dayjs().format('YYYY-MM-DD');
      onChange({ preset, from: today, to: today });
      return;
    }
    if (preset === 'week') {
      onChange({ preset, from: dayjs().startOf('week').format('YYYY-MM-DD'), to: dayjs().format('YYYY-MM-DD') });
      return;
    }
    if (preset === 'month') {
      onChange({ preset, from: dayjs().startOf('month').format('YYYY-MM-DD'), to: dayjs().format('YYYY-MM-DD') });
      return;
    }
    onChange({
      preset,
      from: customFrom ? customFrom.format('YYYY-MM-DD') : null,
      to: customTo ? customTo.format('YYYY-MM-DD') : null,
    });
  }

  function handleCustomChange(which, newValue) {
    if (which === 'from') setCustomFrom(newValue);
    else setCustomTo(newValue);

    onChange({
      preset: 'custom',
      from: which === 'from' ? newValue?.format('YYYY-MM-DD') || null : customFrom?.format('YYYY-MM-DD') || null,
      to: which === 'to' ? newValue?.format('YYYY-MM-DD') || null : customTo?.format('YYYY-MM-DD') || null,
    });
  }

  return (
    <Box>
      <ToggleButtonGroup
        value={value?.preset || 'all'}
        exclusive
        onChange={handlePreset}
        size="small"
        sx={{ flexWrap: 'wrap' }}
      >
        {presets.map((p) => (
          <ToggleButton key={p.value} value={p.value} sx={{ textTransform: 'none' }}>
            {p.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>

      {value?.preset === 'custom' && (
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 1.5 }}>
          <DatePicker
            label="From"
            value={customFrom}
            onChange={(v) => handleCustomChange('from', v)}
            slotProps={{ textField: { size: 'small' } }}
          />
          <DatePicker
            label="To"
            value={customTo}
            onChange={(v) => handleCustomChange('to', v)}
            slotProps={{ textField: { size: 'small' } }}
          />
        </Stack>
      )}
    </Box>
  );
}
