import { useMutation } from '@tanstack/react-query';
import { API } from '../../services';
import { AxiosError } from 'axios';

const likePost = async (postId?: string) => {
  const url = `/posts/${postId}/likes`;
  const res = await API.post(url);
  return res?.data;
};

export const useLikePost = () => {
  return useMutation<any, Error, string>({
    mutationFn: (postId: string) => likePost(postId),
    onSuccess: data => data,
    onError: error => {
      const axiosError = error as AxiosError<{ errorCode?: number }>;
      if (axiosError?.response) {
        console.log(JSON.stringify(axiosError.response?.data, null, 2));
        return axiosError.response?.data;
      }

      console.log(axiosError?.message);
      return axiosError?.message;
    },
  });
};
