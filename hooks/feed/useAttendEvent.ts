import { AxiosError } from 'axios';
import { API } from '../../services';
import { useMutation } from '@tanstack/react-query';


const attendEvent = async (postId?: string): Promise<any> => {
  try {
    const url = `/posts/${postId}/attend`;

    const res = await API.post(url);

    // Check if response contains an error code
    if (res?.data?.errorCode && res.data.errorCode !== 0) {
      throw new Error(`API Error: ${res.data.errorCode} - ${res.data.message || 'Unknown error'}`);
    }

    return res?.data;
  } catch (error) {
    const axiosError = error as AxiosError<{ errorCode?: number; message?: string }>;

    if (axiosError?.response) {
      throw new Error(`API Error: ${axiosError.response?.data?.errorCode} - ${axiosError.response?.data?.message || 'Unknown error'}`);
    }

    throw new Error(`Network Error: ${axiosError?.message}`);
  }
};

export const useAttendEvent = () => {
  return useMutation<any, Error, string>({
    mutationFn: (postId: string) => attendEvent(postId),
  });
};
