import { AxiosError } from 'axios';
import { API } from '../../services';
import { useQuery } from '@tanstack/react-query';

interface GetUserDetailsProps {
  id: string;
}

const getUserDetails = async ({ id }: GetUserDetailsProps) => {
  try {
    const res = await API.get(`/users/${id}`);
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

export const useFetchUserDetails = (id: string) => {
  return useQuery({
    queryKey: ['userDetails', id],
    queryFn: () => getUserDetails({ id }),
    refetchOnWindowFocus: true,
    refetchOnMount: true,
  });
};
