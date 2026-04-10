import { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Typography,
  Stack,
  InputAdornment,
  TextField,
  Dialog,           
  DialogTitle,       
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import { useUsers, useAppDispatch } from '../hooks/useUsers';
import {
  fetchUsers,
  createUser,
  updateUser,
  deleteUser,
  clearError,
} from '../features/users/usersSlice';
import UserTable from '../components/UserTable';
import UserModal from '../components/UserModal';
import Loader from '../components/Loader';
import ErrorAlert from '../components/ErrorAlert';
import type { User, UserFormData } from '../types/user';

export default function UsersList() {
  const dispatch = useAppDispatch();
  const { list, loading, error } = useUsers();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<User | null>(null); // ← ajouté

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const filtered = list.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleOpenCreate = () => {
    setEditingUser(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (user: User) => {
    setEditingUser(user);
    setModalOpen(true);
  };

  const handleClose = () => {
    setModalOpen(false);
    setEditingUser(null);
  };

  const handleSubmit = async (data: UserFormData) => {
    if (editingUser) {
      await dispatch(updateUser({ id: editingUser.id, userData: data }));
    } else {
      await dispatch(createUser(data));
    }
    handleClose();
  };

  // ── Suppression ──────────────────────────────────────── ← ajouté
  const handleOpenDelete = (user: User) => setDeleteTarget(user);
  const handleCancelDelete = () => setDeleteTarget(null);
  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    await dispatch(deleteUser(deleteTarget.id));
    setDeleteTarget(null);
  };

  return (
    <Box maxWidth="lg" mx="auto" px={3} py={5}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={4}
      >
        <Box display="flex" alignItems="center" gap={1.5}>
          <PeopleAltIcon color="primary" sx={{ fontSize: 32 }} />
          <Box>
            <Typography variant="h5" fontWeight={800}>
              Пользователи
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {list.length} пользователей всего
            </Typography>
          </Box>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleOpenCreate}
          sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600 }}
        >
          Добавить пользователя
        </Button>
      </Stack>

      <TextField
        placeholder="Поиск по имени или адресу почты..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        size="small"
        sx={{ mb: 3, width: { xs: '100%', sm: 360 } }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon fontSize="small" color="action" />
            </InputAdornment>
          ),
        }}
      />

      {error && (
        <ErrorAlert
          message={error}
          onRetry={() => {
            dispatch(clearError());
            dispatch(fetchUsers());
          }}
        />
      )}

      {loading && list.length === 0 ? (
        <Loader message="Chargement des utilisateurs..." />
      ) : (
        <UserTable
          users={filtered}
          onEdit={handleOpenEdit}
          onDelete={handleOpenDelete}
        />
      )}

      {/* Modal Create / Edit */}
      <UserModal
        open={modalOpen}
        onClose={handleClose}
        onSubmit={handleSubmit}
        loading={loading}
        user={editingUser}
      />

      {/* Dialog Confirmation Suppression ← ajouté */}
      <Dialog open={Boolean(deleteTarget)} onClose={handleCancelDelete}>
        <DialogTitle fontWeight={700}>Подтвердить удаление</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Вы уверены, что хотите удалить{' '}
            <strong>{deleteTarget?.name}</strong> ?{' '}
            Это действие необратимо.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={handleCancelDelete} color="inherit">
            Отмена
          </Button>
          <Button onClick={handleConfirmDelete} variant="contained" color="error">
            Удалить
          </Button>
        </DialogActions>
      </Dialog>

    </Box>
  );
}