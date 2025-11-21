import { useCallback, useEffect, useMemo, useState } from 'react';
import { SessionService } from './services';
import { useAtom } from 'jotai';
import { sessionStore } from './store';
import { setLogoutCallback } from './services/API';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { COLORS } from './styles/Theme';
import { DefaultTheme, NavigationContainer, Theme } from '@react-navigation/native';
import {
  EditProfile,
  ForgotPassword,
  ForgotPasswordSuccess,
  Landing,
  Login,
  Redirects,
  Register,
  ResetPassword,
  Settings,
  SplashScreen,
  Terms,
  PublicProfile,
  AddExperience,
  EditExperience,
  ChangePassword,
  JobDetails,
  FundingDetails,
  EventDetails,
  CreateEvent,
  CreatePost,
  EditPost,
  EditEvent,
  RegistrationSuccess,
} from './screens';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { BottomNavigation } from './components';
import { StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Layout } from './styles';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import PostDetails from './screens/post/PostDetails';
import Toast from 'react-native-toast-message';

const queryClient = new QueryClient();

const AuthStack = createNativeStackNavigator();
const AppStack = createNativeStackNavigator();

const stacksHeaderOptions = {
  headerShown: false,
  contentStyle: { backgroundColor: COLORS.white },
};

const AuthStackScreens = () => (
  <AuthStack.Navigator initialRouteName="Landing" screenOptions={stacksHeaderOptions}>
    <AuthStack.Screen name="Landing" component={Landing} />
    <AuthStack.Screen name="Register" component={Register} />
    <AuthStack.Screen name="RegistrationSuccess" component={RegistrationSuccess} />
    <AuthStack.Screen name="Login" component={Login} />
    <AuthStack.Screen name="ForgotPassword" component={ForgotPassword} />
    <AuthStack.Screen name="ForgotPasswordSuccess" component={ForgotPasswordSuccess} />
    <AuthStack.Screen name="ResetPassword" component={ResetPassword} />
    <AuthStack.Screen name="Terms" component={Terms} />
  </AuthStack.Navigator>
);

const AppStackScreens = () => (
  <AppStack.Navigator initialRouteName="Redirects" screenOptions={stacksHeaderOptions}>
    <AppStack.Screen name="Redirects" component={Redirects} />
    <AppStack.Screen name="BottomNavigation" component={BottomNavigation} />
    <AppStack.Screen name="Settings" component={Settings} />
    <AppStack.Screen name="EditProfile" component={EditProfile} />
    <AppStack.Screen name="ChangePassword" component={ChangePassword} />
    <AppStack.Screen name="PublicProfile" component={PublicProfile} />
    <AppStack.Screen name="JobDetails" component={JobDetails} />
    <AppStack.Screen name="FundingDetails" component={FundingDetails} />
    <AppStack.Screen name="EventDetails" component={EventDetails} />
    <AppStack.Screen name="AddExperience" component={AddExperience} />
    <AppStack.Screen name="EditExperience" component={EditExperience} />
    <AppStack.Screen name="CreatePost" component={CreatePost} />
    <AppStack.Screen name="PostDetails" component={PostDetails} />
    <AppStack.Screen name="EditPost" component={EditPost} />
    <AppStack.Screen name="CreateEvent" component={CreateEvent} />
    <AppStack.Screen name="EditEvent" component={EditEvent} />
  </AppStack.Navigator>
);

const navigationThemeConfig: Theme = {
  ...DefaultTheme,
  dark: false,
  colors: {
    ...DefaultTheme.colors,
    background: COLORS.white,
    text: COLORS.black,
  },
};

const App = () => {
  const [session, setSession] = useAtom(sessionStore);
  const [showSplash, setShowSplash] = useState<boolean>(true);

  const initialLoad = async () => {
    const userSession = await SessionService.getUserSession();
    if (userSession !== null) setSession(userSession);
  };

  const logout = () => setSession(null);

  useEffect(() => {
    initialLoad();
    // Force logout user if something is wrong with token
    setLogoutCallback(logout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSplashFinish = useCallback(() => {
    setShowSplash(false);
  }, []);

  const renderedScreens = useMemo(() => {
    if (showSplash) return <SplashScreen onFinish={handleSplashFinish} />;
    if (!session) return <AuthStackScreens />;
    return <AppStackScreens />;
  }, [showSplash, session, handleSplashFinish]);

  return (
    <GestureHandlerRootView style={Layout.flex}>
      <QueryClientProvider client={queryClient}>
        <SafeAreaProvider>
          <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
          <KeyboardProvider>
            <BottomSheetModalProvider>
              <NavigationContainer theme={navigationThemeConfig}>{renderedScreens}</NavigationContainer>
            </BottomSheetModalProvider>
          </KeyboardProvider>

          <Toast topOffset={80} />
        </SafeAreaProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
};

export default App;
