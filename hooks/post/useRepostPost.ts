import { useMutation } from '@tanstack/react-query';
import { API } from '../../services';
import { AxiosError } from 'axios';

interface RepostPostProps {
  id: string;
  content: string;
}

const repostPost = async ({ id, content }: RepostPostProps) => {
  const res = await API.post(`/posts/${id}/repost`, { content });
  return res?.data;
};

export const useRepostPost = () => {
  return useMutation({
    mutationFn: repostPost,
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
