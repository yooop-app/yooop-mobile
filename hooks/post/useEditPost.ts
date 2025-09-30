import { API } from '../../services';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';

interface EditPostProps {
  postId?: string;
  title?: string;
  mediaUrls?: string[];
  videoUrl?: string;
  content?: string;
  startDate?: string;
  startTime?: string;
  endDate?: string;
  endTime?: string;
  eventType?: string;
  locationName?: string;
  availableSeats?: number;
}

const editPost = async (data: EditPostProps) => {
  const { postId, ...props } = data;
  const res = await API.patch(`/posts/${postId}`, props);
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
