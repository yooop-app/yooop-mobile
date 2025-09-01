import { API, SessionService } from '../../services';
import { useMutation } from '@tanstack/react-query';

const uploadPhoto = async (formData: any) => {
  const token = await SessionService.getAccessToken();

  const res = await API.post('/uploads', formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'multipart/form-data',
    },
  });
  return res?.data;
};

export const useUploadPhoto = () => {
  return useMutation({
    mutationFn: uploadPhoto,
    onSuccess: data => data,
    onError: error => error,
  });
};
