import { AxiosError } from 'axios';
import { API } from '../../services';
import { useQuery } from '@tanstack/react-query';

const getPostReposts = async (postId: string) => {
  try {
    const res = await API.get(`/post/${postId}/repost`);

    return res?.data;
  } catch (error) {
    const axiosError = error as AxiosError<{ errorCode?: number }>;

    if (axiosError?.response) {
      console.log(JSON.stringify(axiosError.response?.data, null, 2));
    }

    console.log(axiosError?.message);
    throw new Error('Error occurred while fetching post');
  }
};

export const useFetchPostReposts = (postId: string) => {
  return useQuery({
    queryKey: ['postReposts', postId],
    queryFn: () => getPostReposts(postId),
    refetchOnWindowFocus: true,
    refetchOnMount: true,
  });
};
