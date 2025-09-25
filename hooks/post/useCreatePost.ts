import { useMutation } from '@tanstack/react-query';
import { API } from '../../services';
import { AxiosError } from 'axios';

interface CreatePostProps {
  type?: string;
  title?: string;
  mediaUrls?: string[];
  videoUrl?: string;
  startDate?: string;
  startTime?: string;
  endDate?: string;
  endTime?: string;
  eventType?: string;
  locationName?: string;
  content?: string;
  availableSeats?: number;
}

const createPost = async (postData: CreatePostProps) => {
  const res = await API.post('/posts', postData);
  return res?.data;
};

export const useCreatePost = () => {
  return useMutation({
    mutationFn: createPost,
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
