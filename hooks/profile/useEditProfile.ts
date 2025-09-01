import { API } from '../../services';
import { useMutation } from '@tanstack/react-query';
import { User } from '../../models';
import { AxiosError } from 'axios';

const editProfile = async ({ name, bio, avatarUrl, locationName }: User) => {
  const res = await API.patch('/profile', { name, bio, avatarUrl, locationName });
  return res?.data;
};

export const useEditProfile = () => {
  return useMutation({
    mutationFn: editProfile,
    onSuccess: data => data,
    onError: error => {
      const axiosError = error as AxiosError<{ errorCode?: number }>;
      if (axiosError?.response) {
        console.log(JSON.stringify(axiosError.response?.data, null, 2));
        return axiosError.response?.data;
      }

      console.log(axiosError?.message);
      return axiosError?.message;
    },
  });
};
