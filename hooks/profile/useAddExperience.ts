import { useMutation } from '@tanstack/react-query';
import { API } from '../../services';
import { AxiosError } from 'axios';
import type { Experience } from '../../models';

interface AddExperienceProps {
  title: string;
  companyName: string;
  locationName: string;
  currentWorkplace: boolean;
  startDate: string;
  endDate: string;
}

const addExperience = async (experienceData: AddExperienceProps) => {
  const res = await API.post('/experiences', experienceData);
  return res?.data;
};

export const useAddExperience = () => {
  return useMutation({
    mutationFn: addExperience,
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
