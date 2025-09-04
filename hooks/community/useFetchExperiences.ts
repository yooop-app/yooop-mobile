import { AxiosError } from 'axios';
import { API } from '../../services';
import { useQuery } from '@tanstack/react-query';

interface GetExperiencesProps {
  userId: string;
}

const getExperiences = async ({ userId }: GetExperiencesProps) => {
  try {
    const res = await API.get(`/users/${userId}/experiences`);
    return res?.data;
  } catch (error) {
    const axiosError = error as AxiosError<{ errorCode?: number }>;

    if (axiosError?.response) {
      console.log(JSON.stringify(axiosError.response?.data, null, 2));
      return axiosError.response?.data;
    }

    console.log(axiosError?.message);
    return axiosError?.message;
  }
};

export const useFetchExperiences = (userId: string) => {
  return useQuery({
    queryKey: ['experiences', userId],
    queryFn: () => getExperiences({ userId }),
    refetchOnWindowFocus: true,
    refetchOnMount: true,
  });
};
