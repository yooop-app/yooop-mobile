import { AxiosError } from 'axios';
import { API } from '../../services';
import { useQuery } from '@tanstack/react-query';
import { Post } from '../../models';

interface PostResponse {
  message: string;
  results: {
    post: Post;
    comments: any[];
  };
}

const getPost = async (postId: string): Promise<PostResponse> => {
  try {
    const res = await API.get(`/posts/${postId}`);
    return res?.data;
  } catch (error) {
    const axiosError = error as AxiosError<{ errorCode?: number }>;

    if (axiosError?.response) {
      console.log(JSON.stringify(axiosError.response?.data, null, 2));
      throw new Error(axiosError.response?.data?.message || 'Failed to fetch post');
    }

    console.log(axiosError?.message);
    throw new Error('Network error occurred while fetching post');
  }
};

export const useFetchPost = (postId: string, enabled: boolean = true) => {
  return useQuery<PostResponse>({ 
    queryKey: ['post', postId], 
    queryFn: () => getPost(postId), 
    enabled: enabled && !!postId,
    refetchOnWindowFocus: true, 
    refetchOnMount: true 
  });
};
