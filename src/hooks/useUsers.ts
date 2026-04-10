import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../app/store';

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector = <T>(selector: (state: RootState) => T): T =>
  useSelector(selector);

export const useUsers = () => {
  const dispatch = useAppDispatch();
  const { list, selected, loading, error } = useAppSelector(
    (state) => state.users
  );
  return { dispatch, list, selected, loading, error };
};
