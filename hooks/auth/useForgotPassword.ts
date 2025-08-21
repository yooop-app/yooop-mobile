import { Dispatch, SetStateAction } from 'react';

import { useMutation } from '@tanstack/react-query';

import { API } from '../../services';
import { AxiosError } from 'axios';

import { Validators } from '../../utils';
import { UserCredentials } from '../../models';

const forgotPassword = async ({ email }: UserCredentials) => {
  if (email === '') {
    throw new Error('EMPTY_FIELD'); // Custom error code for empty field
  }

  if (!Validators.validateEmail(email as string)) {
    throw new Error('INVALID_EMAIL'); // Custom error code for invalid email
  }

  const res = await API.post('/forgot-password', { email });
  return res?.data;
};

export const useForgotPassword = (setError: Dispatch<SetStateAction<string | null>>) => {
  return useMutation({
    mutationFn: async ({ email }: UserCredentials) => {
      setError(null); // Reset error
      return forgotPassword({ email });
    },
    onSuccess: async data => {
      return data;
    },
    onError: (
      error: AxiosError<{
        message: SetStateAction<string | null>;
        errorCode?: number;
      }>
    ) => {
      if (error instanceof Error) {
        // Handle custom validation errors
        if (error?.message === 'EMPTY_FIELD') {
          setError('Please fill in the email address of your account.');
          return;
        }
        if (error?.message === 'INVALID_EMAIL') {
          setError('Please specify a valid email.');
          return;
        }
      }

      // if (error?.response) {
      //   if (error.response?.data?.errorCode) {
      //     switch (error?.response?.data?.errorCode) {
      //       case 4:
      //         setError('User with this email address does not exist.');
      //         return;
      //       default:
      //         return;
      //     }
      //   }

      //   console.log(JSON.stringify(error.response?.data, null, 2));
      //   return error.response?.data;
      // }

      if (error?.response?.data) {
        setError(error.response.data?.message);

        console.log(JSON.stringify(error.response?.data, null, 2));
        return error.response?.data;
      }

      setError('Oops! Something went wrong. Please try again.');
      console.log(error?.message);
      return error?.message;
    },
  });
};
