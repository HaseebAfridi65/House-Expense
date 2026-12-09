import { AppBar, Toolbar, IconButton, Typography, Box, Tooltip } from '@mui/material';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import dayjs from 'dayjs';
import { useLocation } from 'react-router-dom';
import { useThemeMode } from '../../context/ThemeModeContext';

const titles = {
  '/dashboard': 'Dashboard',
  '/expenses': 'Expenses',
  '/expenses/new': 'Add Expense',
  '/reports': 'Reports',
  '/settings': 'Settings',
};

function pageTitle(pathname) {
  if (titles[pathname]) return titles[pathname];
  if (pathname.match(/^\/expenses\/.+\/edit$/)) return 'Edit Expense';
  return 'Ghar Kharcha';
}

export default function Topbar({ onMenuClick }) {
  const location = useLocation();
  const { mode, toggleMode } = useThemeMode();

  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="inherit"
      sx={{ borderBottom: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}
    >
      <Toolbar sx={{ gap: 1, minHeight: { xs: 60, sm: 68 } }}>
        <IconButton
          edge="start"
          onClick={onMenuClick}
          sx={{ display: { xs: 'inline-flex', md: 'none' } }}
          aria-label="Open navigation"
        >
          <MenuRoundedIcon />
        </IconButton>

        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h6" sx={{ fontSize: 18 }}>
            {pageTitle(location.pathname)}
          </Typography>
        </Box>

        <Typography variant="body2" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' }, mr: 1 }}>
          {dayjs().format('D MMMM YYYY')}
        </Typography>

        <Tooltip title={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
          <IconButton
            onClick={toggleMode}
            aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            sx={{
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 2,
              color: 'primary.main',
            }}
          >
            {mode === 'dark' ? <LightModeRoundedIcon /> : <DarkModeRoundedIcon />}
          </IconButton>
        </Tooltip>
      </Toolbar>
    </AppBar>
  );
}
