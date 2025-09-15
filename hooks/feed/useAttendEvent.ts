import { AxiosError } from 'axios';
import { API } from '../../services';
import { useMutation } from '@tanstack/react-query';


const attendEvent = async (postId?: string) => {
  const url = `/posts/${postId}/attend`;
  const res = await API.post(url);
  return res?.data;
};

export const useAttendEvent = () => {
  return useMutation<any, Error, string>({
    mutationFn: (postId: string) => attendEvent(postId),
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
