import { AxiosError } from 'axios';
import { API } from '../../services';
import { useQuery } from '@tanstack/react-query';

interface GetUsersProps {
  search?: string;
}

const getUsers = async ({ search }: GetUsersProps) => {
  try {
    const res = await API.get('/users', { params: { search } });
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

export const useFetchUsers = (search?: string) => {
  return useQuery({
    queryKey: ['users', search],
    queryFn: () => getUsers({ search }),
    refetchOnWindowFocus: true,
    refetchOnMount: true,
  });
};
