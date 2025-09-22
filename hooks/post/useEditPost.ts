import { API } from '../../services';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';

interface EditPostProps {
  postId: string;
  title: string;
  mediaUrls: string[];
  videoUrl: string;
  content: string;
}

const editPost = async ({ postId, title, mediaUrls, videoUrl, content }: EditPostProps) => {
  const res = await API.patch(`/posts/${postId}`, { title, mediaUrls, videoUrl, content });
  return res?.data;
};

export const useEditPost = () => {
  return useMutation({
    mutationFn: editPost,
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
