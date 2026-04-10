import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  Avatar,
  Typography,
  Button,
  Divider,
  Stack,
  Chip,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EmailIcon from '@mui/icons-material/Email';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import BadgeIcon from '@mui/icons-material/Badge';
import { useUsers, useAppDispatch } from '../hooks/useUsers';
import { fetchUserById, clearSelected } from '../features/users/usersSlice';
import Loader from '../components/Loader';
import ErrorAlert from '../components/ErrorAlert';
import { formatDate } from '../utils/formatDate';

export default function UserDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { selected, loading, error } = useUsers();

  useEffect(() => {
    if (id) dispatch(fetchUserById(id));
    return () => {
      dispatch(clearSelected());
    };
  }, [dispatch, id]);

  if (loading) return <Loader message="Загрузка профиля..." />;

  if (error)
    return (
      <Box maxWidth="sm" mx="auto" px={3} py={5}>
        <ErrorAlert
          message={error}
          onRetry={() => id && dispatch(fetchUserById(id))}
        />
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/')}
          sx={{ mt: 2 }}
        >
          Вернуться к списку
        </Button>
      </Box>
    );

  if (!selected) return null;

  return (
    <Box maxWidth="sm" mx="auto" px={3} py={5}>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate('/')}
        sx={{ mb: 3, textTransform: 'none' }}
      >
        Вернуться к списку
      </Button>

      <Card elevation={0} variant="outlined" sx={{ borderRadius: 3 }}>
        <Box
          sx={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            py: 5,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Avatar
            src={selected.avatar}
            alt={selected.name}
            sx={{
              width: 96,
              height: 96,
              fontSize: 40,
              border: '4px solid white',
            }}
          >
            {selected.name.charAt(0).toUpperCase()}
          </Avatar>
          <Box textAlign="center">
            <Typography variant="h5" fontWeight={800} color="white">
              {selected.name}
            </Typography>
            <Chip
              label="Активен"
              size="small"
              sx={{ mt: 1, bgcolor: 'success.main', color: 'white' }}
            />
          </Box>
        </Box>

        <CardContent sx={{ p: 4 }}>
          <Typography variant="overline" color="text.secondary" fontWeight={700}>
            Информация
          </Typography>
          <Divider sx={{ my: 1.5 }} />

          <Stack spacing={3} mt={2}>
            <Box display="flex" alignItems="center" gap={2}>
              <BadgeIcon color="action" />
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Идентификатор
                </Typography>
                <Typography fontWeight={600}>#{selected.id}</Typography>
              </Box>
            </Box>

            <Box display="flex" alignItems="center" gap={2}>
              <EmailIcon color="action" />
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Электронная почта
                </Typography>
                <Typography fontWeight={600}>{selected.email}</Typography>
              </Box>
            </Box>

            <Box display="flex" alignItems="center" gap={2}>
              <CalendarTodayIcon color="action" />
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Участник с
                </Typography>
                <Typography fontWeight={600}>
                  {formatDate(selected.createdAt)}
                </Typography>
              </Box>
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}