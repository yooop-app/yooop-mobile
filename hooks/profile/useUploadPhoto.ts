import axios, { AxiosError } from 'axios';
import { SessionService } from '../../services';
import { useMutation } from '@tanstack/react-query';
import Config from 'react-native-config';

const uploadPhoto = async (formData: any) => {
  const token = await SessionService.getAccessToken();

  const res = await axios.post(`${Config.API_URL}/uploads`, formData, {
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
    onError: (error: AxiosError<{ errorCode?: number }>) => {
      if (error?.response) {
        console.log(JSON.stringify(error.response?.data, null, 2));
        return error.response?.data;
      }

      console.log(JSON.stringify(error, null, 2));
      console.log(error?.message);
      return error?.message;
    },
  });
};
