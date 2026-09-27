import { AppBar, Toolbar, IconButton, Typography, Box } from '@mui/material';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import dayjs from 'dayjs';
import { useLocation } from 'react-router-dom';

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

  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="inherit"
      sx={{ borderBottom: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}
    >
      <Toolbar sx={{ gap: 1 }}>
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

        <Typography variant="body2" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' } }}>
          {dayjs().format('D MMMM YYYY')}
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
