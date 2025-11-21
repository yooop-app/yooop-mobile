import { Dispatch, SetStateAction } from 'react';

import { useMutation } from '@tanstack/react-query';

import { API, SessionService } from '../../services';
import { AxiosError } from 'axios';

import { UserCredentials, User } from '../../models';
import { Validators } from '../../utils';

const login = async ({ email, password }: UserCredentials) => {
  if (email === '' || password === '') {
    throw new Error('EMPTY_FIELDS'); // Custom error code for empty fields
  }

  if (!Validators.validateEmail(email as string)) {
    throw new Error('INVALID_EMAIL'); // Custom error code for invalid email
  }

  const res = await API.post('/login', { email, password });
  return res?.data;
};

export const useLogin = (setSession: Dispatch<SetStateAction<User | null>>, setError: Dispatch<SetStateAction<string | null>>) => {
  return useMutation({
    mutationFn: async (credentials: UserCredentials) => {
      setError(null); // Reset error
      return login(credentials);
    },
    onSuccess: async data => {
      await SessionService.setAccessToken(data?.token);
      await SessionService.setUserSession(data?.results);
      setSession(data?.results);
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
        if (error?.message === 'EMPTY_FIELDS') {
          setError('Please fill in all the required fields.');
          return;
        }
        if (error?.message === 'INVALID_EMAIL') {
          setError('Please specify a valid email.');
          return;
        }
      }

      if (error?.response && error?.response?.data) {
        if (error.response?.data?.errorCode) {
          switch (error?.response?.data?.errorCode) {
            case 4:
              setError('Unable to log in. Please check your credentials.');
              return;
            default:
              return setError(error.response.data?.message);
          }
        }

        console.log(JSON.stringify(error.response?.data, null, 2));
        return error.response?.data;
      }

      // if (error?.response?.data) {
      //   setError(error.response.data?.message);

      //   console.log(JSON.stringify(error.response?.data, null, 2));
      //   return error.response?.data;
      // }

      setError('Oops! Something went wrong. Please try again.');
      console.log(error?.message);
      return error?.message;
    },
  });
};
