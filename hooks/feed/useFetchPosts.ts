import { AxiosError } from 'axios';
import { API } from '../../services';
import { useQuery } from '@tanstack/react-query';
import { Post } from '../../models';

interface PostsResponse {
  results: Post[];
}

interface PostsQueryParams {
  type?: string;
}

const getPosts = async (params?: PostsQueryParams): Promise<PostsResponse> => {
  try {
    // Build query string
    const queryParams = new URLSearchParams();
    if (params?.type && params.type !== 'all') {
      queryParams.append('type', params.type);
    }
    
    const queryString = queryParams.toString();
    const url = queryString ? `/posts?${queryString}` : '/posts';
    
    const res = await API.get(url);

    return res?.data;
  } catch (error) {
    const axiosError = error as AxiosError<{ errorCode?: number }>;

    if (axiosError?.response) {
      console.log(JSON.stringify(axiosError.response?.data, null, 2));
      // Return empty results on error
      return { results: [] };
    }

    console.log(axiosError?.message);
    // Return empty results on network error
    return { results: [] };
  }
};

export const useFetchPosts = (params?: PostsQueryParams) => {
  return useQuery<PostsResponse>({ 
    queryKey: ['posts', params], 
    queryFn: () => getPosts(params), 
    refetchOnWindowFocus: true, 
    refetchOnMount: true 
  });
};
