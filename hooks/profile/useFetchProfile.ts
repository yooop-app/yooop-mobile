import { AxiosError } from 'axios';
import { API } from '../../services';
import { useQuery } from '@tanstack/react-query';

const getUserProfile = async () => {
  try {
    const res = await API.get('/profile');
    return res?.data;
  } catch (error) {
    const axiosError = error as AxiosError<{ errorCode?: number }>;

    if (axiosError?.response) {
      console.log(JSON.stringify(axiosError.response?.data, null, 2));
      return axiosError.response?.data;
    }

    console.log(axiosError?.message);
    return axiosError?.message;
  }
};

export const useFetchProfile = () => {
  return useQuery({ queryKey: ['profile'], queryFn: getUserProfile, refetchOnWindowFocus: true, refetchOnMount: true });
};
