import { API } from '../../services';
import { useMutation } from '@tanstack/react-query';
import { Experience } from '../../models';
import { AxiosError } from 'axios';

interface EditExperienceProps {
  _id: string;
  title: string;
  companyName: string;
  locationName: string;
  currentWorkplace: boolean;
  startDate: string;
  endDate: string;
}

const editExperience = async ({ _id, title, companyName, locationName, currentWorkplace, startDate, endDate }: EditExperienceProps) => {
  const res = await API.patch(`/experiences/${_id}`, { title, companyName, locationName, currentWorkplace, startDate, endDate });
  return res?.data;
};

export const useEditExperience = () => {
  return useMutation({
    mutationFn: editExperience,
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
