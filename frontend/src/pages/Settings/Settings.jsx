import { Box, Card, CardContent, Typography, Avatar, Stack, Button, Divider } from '@mui/material';
import { useAuth } from '../../context/AuthContext';

export default function Settings() {
  const { user, logout } = useAuth();

  return (
    <Box sx={{ maxWidth: 560 }}>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 2.5 }}>
        Settings
      </Typography>

      <Card>
        <CardContent>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
            <Avatar sx={{ width: 56, height: 56, bgcolor: 'primary.main' }}>
              {(user?.email || '?')[0].toUpperCase()}
            </Avatar>
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                {user?.email}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Signed in with Supabase Authentication
              </Typography>
            </Box>
          </Stack>

          <Divider sx={{ mb: 3 }} />

          <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
            Ghar Kharcha keeps every family member on the same page while the
            house is being built — everyone signed in sees the same shared
            list of construction expenses.
          </Typography>

          <Button variant="outlined" color="error" onClick={logout}>
            Log Out
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
