import { useEffect } from 'react';
import { COLORS } from '../styles/Theme';
import ScreenLoading from './ScreenLoading';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { useAtomValue } from 'jotai';
import { NavigationProps } from '../types/navigationTypes';
import { sessionStore } from '../store';

const Redirects = () => {
  const navigation = useNavigation<NavigationProps<'Redirects'>>();
  const session = useAtomValue(sessionStore);

  useEffect(() => {
    const redirect = () => {
      if (session) {
        navigation.dispatch(
          CommonActions.reset({
            index: 0,
            routes: [
              {
                name: 'BottomNavigation',
                state: {
                  routes: [
                    {
                      name: 'CommunityTab',
                      state: {
                        routes: [{ name: 'Community' }],
                      },
                    },
                  ],
                },
              },
            ],
          })
        );
      }
    };

    setTimeout(() => {
      redirect();
    }, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <ScreenLoading loaderSize="small" loaderColor={COLORS.black} />;
};

export default Redirects;
