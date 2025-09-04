import { NavigatorScreenParams } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { User } from '../models';

export type DeviceStackParamList = {
  Community: undefined;
  Feed: undefined;
  Profile: undefined;
};

export type BottomTabParamList = {
  Community: NavigatorScreenParams<DeviceStackParamList>;
  Feed: NavigatorScreenParams<DeviceStackParamList>;
  Profile: NavigatorScreenParams<DeviceStackParamList>;
};

export type RootStackParamList = {
  Landing: undefined;
  Register: undefined;
  Login: undefined;
  ForgotPassword: undefined;
  ForgotPasswordSuccess: undefined;
  ResetPassword: undefined;
  Redirects: undefined;
  BottomNavigation: NavigatorScreenParams<BottomTabParamList>;
  Profile: undefined;
  PublicProfile: { user: User['_id'] };
  Profile: {id: string};
  Header: undefined;
  HeaderNavigation: undefined;
  Terms: undefined;
  EditProfile: undefined;
  Settings: undefined;
  ChangePassword: undefined;
  CreatePost: undefined;
  CreateEvent: undefined;
};

// Define a type for the navigation prop
export type NavigationProps<T extends keyof RootStackParamList> = NativeStackNavigationProp<RootStackParamList, T>;
