import { AxiosError } from 'axios';
import { API } from '../../services';
import { useQuery } from '@tanstack/react-query';

interface GetUserDetailsProps {
  userId: string;
}

const getUserDetails = async ({ userId }: GetUserDetailsProps) => {
  try {
    const res = await API.get(`/users/${userId}`);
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

export const useFetchUserDetails = (userId: string) => {
  return useQuery({
    queryKey: ['userDetails', userId],
    queryFn: () => getUserDetails({ userId }),
    refetchOnWindowFocus: true,
    refetchOnMount: true,
  });
};
