import { AxiosError } from 'axios';
import { API } from '../../services';
import { useQuery } from '@tanstack/react-query';

const getPostComments = async (postId: string) => {
  try {
    const res = await API.get(`/post/${postId}/comments`);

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

export const useFetchPostComments = (postId: string) => {
  return useQuery({
    queryKey: ['postComments', postId],
    queryFn: () => getPostComments(postId),
    refetchOnWindowFocus: true,
    refetchOnMount: true,
  });
};
