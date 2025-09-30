import { NavigatorScreenParams } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Post, Experience } from '../models';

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
  Community: undefined;
  Feed: undefined;
  Landing: undefined;
  Register: undefined;
  RegistrationSuccess: undefined;
  Login: undefined;
  ForgotPassword: undefined;
  ForgotPasswordSuccess: undefined;
  ResetPassword: undefined;
  Redirects: undefined;
  BottomNavigation: NavigatorScreenParams<BottomTabParamList>;
  // todo change to id
  PublicProfile: { user: string };
  Profile: { id: string };
  Header: undefined;
  HeaderNavigation: undefined;
  Terms: undefined;
  EditProfile: undefined;
  Settings: undefined;
  ChangePassword: undefined;
  CreatePost: undefined;
  CreateEvent: undefined;
  AddExperience: undefined;
  EditExperience: { experience: Experience };
  JobDetails: { post: Post };
  FundingDetails: { post: Post };
  EventDetails: { postId: string };
  PostDetails: { postId: string };
  EditPost: { postId: string };
  EditEvent: { postId: string };
};

// Define a type for the navigation prop
export type NavigationProps<T extends keyof RootStackParamList> = NativeStackNavigationProp<RootStackParamList, T>;
