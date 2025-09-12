import { NavigatorScreenParams } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Post, User } from '../models';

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
  JobDetails: { post: Post };
  FundingDetails: { post: Post };
  EventDetails: { postId: string };
};

// Define a type for the navigation prop
export type NavigationProps<T extends keyof RootStackParamList> = NativeStackNavigationProp<RootStackParamList, T>;
