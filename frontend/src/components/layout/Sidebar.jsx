import { NavLink } from 'react-router-dom';
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Avatar,
  IconButton,
  Divider,
} from '@mui/material';
import SpaceDashboardRoundedIcon from '@mui/icons-material/SpaceDashboardRounded';
import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded';
import AddCircleRoundedIcon from '@mui/icons-material/AddCircleRounded';
import BarChartRoundedIcon from '@mui/icons-material/BarChartRounded';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import HomeWorkRoundedIcon from '@mui/icons-material/HomeWorkRounded';
import { useAuth } from '../../context/AuthContext';

export const SIDEBAR_WIDTH = 248;

const navItems = [
  { label: 'Dashboard', to: '/dashboard', icon: <SpaceDashboardRoundedIcon /> },
  { label: 'Expenses', to: '/expenses', icon: <ReceiptLongRoundedIcon /> },
  { label: 'Add Expense', to: '/expenses/new', icon: <AddCircleRoundedIcon /> },
  { label: 'Reports', to: '/reports', icon: <BarChartRoundedIcon /> },
  { label: 'Settings', to: '/settings', icon: <SettingsRoundedIcon /> },
];

function SidebarContent({ onNavigate }) {
  const { user, logout } = useAuth();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', bgcolor: 'background.paper', color: 'text.primary' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, px: 2.5, py: 3 }}>
        <Avatar sx={{ bgcolor: 'primary.main', color: 'primary.contrastText', width: 38, height: 38, borderRadius: 2.5 }}>
          <HomeWorkRoundedIcon fontSize="small" />
        </Avatar>
        <Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.02em' }}>
            Ghar Kharcha
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Construction expenses
          </Typography>
        </Box>
      </Box>

      <Divider />

      <List sx={{ flexGrow: 1, px: 1.5, py: 2 }}>
        {navItems.map((item) => (
          <ListItemButton
            key={item.to}
            component={NavLink}
            to={item.to}
            onClick={onNavigate}
            sx={{
              borderRadius: 2,
              mb: 0.6,
              minHeight: 44,
              color: 'text.secondary',
              '& .MuiListItemIcon-root': { color: 'inherit' },
              '&:hover': { bgcolor: 'action.hover', color: 'text.primary' },
              '&.active': {
                bgcolor: (theme) => theme.palette.mode === 'dark' ? 'rgba(163, 177, 138, 0.16)' : 'rgba(82, 121, 111, 0.11)',
                color: 'primary.main',
                '& .MuiListItemIcon-root': { color: 'primary.main' },
                '&:hover': {
                  bgcolor: (theme) => theme.palette.mode === 'dark' ? 'rgba(163, 177, 138, 0.22)' : 'rgba(82, 121, 111, 0.16)',
                },
              },
            }}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 650, fontSize: 14 }} />
          </ListItemButton>
        ))}
      </List>

      <Divider />

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, p: 2 }}>
        <Avatar sx={{ width: 34, height: 34, bgcolor: 'action.selected', color: 'text.primary', fontSize: 14 }}>
          {(user?.email || '?')[0].toUpperCase()}
        </Avatar>
        <Box sx={{ minWidth: 0, flexGrow: 1 }}>
          <Typography variant="body2" noWrap sx={{ fontWeight: 600 }}>
            {user?.email}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Family member
          </Typography>
        </Box>
        <IconButton size="small" onClick={logout} aria-label="Log out" title="Log out">
          <LogoutRoundedIcon fontSize="small" />
        </IconButton>
      </Box>
    </Box>
  );
}

export default function Sidebar({ mobileOpen, onClose }) {
  return (
    <>
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', md: 'block' },
          width: SIDEBAR_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: SIDEBAR_WIDTH,
            boxSizing: 'border-box',
            borderRight: '1px solid',
            borderColor: 'divider',
            bgcolor: 'background.paper',
          },
        }}
        open
      >
        <SidebarContent />
      </Drawer>

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            width: SIDEBAR_WIDTH,
            boxSizing: 'border-box',
            bgcolor: 'background.paper',
          },
        }}
      >
        <SidebarContent onNavigate={onClose} />
      </Drawer>
    </>
  );
}
