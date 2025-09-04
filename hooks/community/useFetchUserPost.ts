import { AxiosError } from 'axios';
import { API } from '../../services';
import { useQuery } from '@tanstack/react-query';

interface GetUserPostProps {
  userId: string;
}

const getUserPost = async ({ userId }: GetUserPostProps) => {
  try {
    const res = await API.get(`/users/${userId}/posts`);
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

export const useFetchUserPost = (userId: string) => {
  return useQuery({
    queryKey: ['userPosts', userId],
    queryFn: () => getUserPost({ userId }),
    refetchOnWindowFocus: true,
    refetchOnMount: true,
  });
};
