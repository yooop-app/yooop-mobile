import { useMutation } from '@tanstack/react-query';
import { API } from '../../services';
import { AxiosError } from 'axios';

interface AddPostProps {
  type: string;
  title: string;
  mediaUrls: string[];
  videoUrl: string;
  content: string;
}

const addPost = async (postData: AddPostProps) => {
  const res = await API.post('/posts', postData);
  return res?.data;
};

export const useAddPost = () => {
  return useMutation({
    mutationFn: addPost,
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
