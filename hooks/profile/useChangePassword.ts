import { useMutation } from '@tanstack/react-query';
import { API } from '../../services';
import { AxiosError } from 'axios';
import { ChangePasswordCredentials } from '../../models';
import { Dispatch, SetStateAction } from 'react';

const changePassword = async ({ oldPassword, newPassword }: ChangePasswordCredentials) => {
  const res = await API.patch('/change-password', { oldPassword, newPassword });
  console.log(res);
  return res?.data;
};

export const useChangePassword = (setError: Dispatch<SetStateAction<string | null>>) => {
  return useMutation({
    mutationFn: changePassword,
    onSuccess: data => data,
    onError: (error: AxiosError<{ errorCode?: number }>) => {
      if (error?.response) {
        if (error.response?.data?.errorCode) {
          switch (error?.response?.data?.errorCode) {
            case 22:
              setError('Old password must be at least 8 characters long.');
              return;
            default:
              return;
          }
        }

        console.log(JSON.stringify(error.response?.data, null, 2));
        return error.response?.data;
      }

      setError('Oops! Something went wrong. Please try again.');
      console.log(error?.message);
      return error?.message;
    },
  });
};
