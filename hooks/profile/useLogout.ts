import { Dispatch, SetStateAction, useCallback } from 'react';
import { SessionService } from '../../services';
import { User } from '../../models';

const useLogout = (setSession: Dispatch<SetStateAction<User | null>>) => {
  const logout = useCallback(async () => {
    await SessionService.clearStorage();
    setSession(null);
  }, [setSession]);

  return logout;
};

export default useLogout;
