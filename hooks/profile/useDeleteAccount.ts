import { useMutation } from '@tanstack/react-query';
import { API } from '../../services';

const deleteAccount = async () => {
  const res = await API.delete('/profile');
  return res?.data;
};

export const useDeleteAccount = () => {
  return useMutation({
    mutationFn: deleteAccount,
  });
};
