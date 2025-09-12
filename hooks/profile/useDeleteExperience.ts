import { useMutation } from '@tanstack/react-query';
import { API } from '../../services';

const deleteExperience = async (id: string) => {
  const res = await API.delete(`/experiences/${id}`);
  return res?.data;
};

export const useDeleteExperience = () => {
  return useMutation({
    mutationFn: deleteExperience,
    onSuccess: data => data,
    onError: error => error,
  });
};
