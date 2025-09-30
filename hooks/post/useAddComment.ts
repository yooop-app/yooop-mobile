import { useMutation } from '@tanstack/react-query';
import { API } from '../../services';
import { AxiosError } from 'axios';

interface AddCommentProps {
  postId: string;
  content: string;
}

const addComment = async ({ postId, content }: AddCommentProps) => {
  const res = await API.post(`/posts/${postId}/comments`, { content });
  return res?.data;
};

export const useAddComment = () => {
  return useMutation({
    mutationFn: addComment,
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
