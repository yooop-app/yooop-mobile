import axios, { AxiosRequestConfig } from 'axios';
import Config from 'react-native-config';

import { SessionService } from './SessionService';

let isLoggingOut = false;
let logoutCallback: (() => void) | null = null;

export const setLogoutCallback = (callback: () => void) => {
  logoutCallback = callback;
};

const instance = axios.create({
  baseURL: Config.API_URL,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

instance.interceptors.request.use(
  async (config: AxiosRequestConfig): Promise<any> => {
    const token = await SessionService.getAccessToken();

    if (token) {
      config.headers = {
        Authorization: `Bearer ${token}`,
      };
    }

    return config;
  },
  error => Promise.reject(error)
);

instance.interceptors.response.use(
  response => response,
  async error => {
    const originalConfig = error.config;

    if (originalConfig?.url !== '/signin' && error?.response) {
      if (error?.response?.status === 401 && !originalConfig?._retry && !isLoggingOut) {
        const errorCode = error.response.data?.errorCode;
        // 1: No auth token was found
        // 11: User not found
        // 100: Invalid Token
        // 102: JWT Malformed
        if ([1, 11, 100, 102].includes(errorCode) && logoutCallback) {
          isLoggingOut = true;
          await SessionService.clearStorage();
          logoutCallback();
          isLoggingOut = false;
          return Promise.reject(error);
        }

        // 101: JWT expired
        if (errorCode === 101) {
          originalConfig._retry = true;

          try {
            const res = await instance.post('/refresh-token', {
              token: await SessionService.getAccessToken(),
            });

            const { token } = res.data;
            await SessionService.setAccessToken(token);

            originalConfig.headers.Authorization = `Bearer ${token}`;
            return instance(originalConfig);
          } catch (err) {
            console.log('Refresh token failed:', err);
            await SessionService.clearStorage();
            return Promise.reject(err);
          }
        }
      }
    }

    return Promise.reject(error);
  }
);

export default instance;
