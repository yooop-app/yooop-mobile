import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { COLORS } from '../../styles/Theme';
import { Community, Feed, Profile } from '../../screens';
import BottomNavigationItem from './BottomNavigationItem';
import { Platform } from 'react-native';
import { ActionButton, BottomActionModal, FloatingActionButton } from '../index';
import { useNavigation } from '@react-navigation/native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useCallback, useRef } from 'react';

const BottomStack = createBottomTabNavigator();
const CommunityStack = createNativeStackNavigator();
const FeedStack = createNativeStackNavigator();
const ProfileStack = createNativeStackNavigator();

const StacksHeaderOptions = {
  headerShown: false,
  contentStyle: { backgroundColor: COLORS.white },
};

const CommunityStackScreens = () => (
  <CommunityStack.Navigator screenOptions={StacksHeaderOptions}>
    <CommunityStack.Screen name="Community" component={Community} />
  </CommunityStack.Navigator>
);

const FeedStackScreens = () => (
  <FeedStack.Navigator screenOptions={StacksHeaderOptions}>
    <FeedStack.Screen name="Feed" component={Feed} />
  </FeedStack.Navigator>
);

const ProfileStackScreens = () => (
  <ProfileStack.Navigator screenOptions={StacksHeaderOptions}>
    <ProfileStack.Screen name="Profile" component={Profile} />
  </ProfileStack.Navigator>
);

const createTabBarIcon =
  (name: string) =>
  ({ focused }: { focused: boolean }) =>
    <BottomNavigationItem name={name} isFocused={focused} />;

const NavigatorScreenOptions = {
  headerShown: false,
  tabBarAllowFontScaling: false,
  headerTitleAllowFontScaling: false,
  tabBarInactiveTintColor: COLORS.black,
  tabBarActiveTintColor: COLORS.black,
  tabBarLabelStyle: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 12,
  },
  tabBarStyle: {
    backgroundColor: COLORS.white,
    ...Platform.select({
      android: {
        paddingTop: 12,
        height: 80,
      },
      ios: {
        paddingTop: 12,
        height: 100,
      },
    }),
    shadowColor: COLORS.black,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.37,
    shadowRadius: 7.49,
    elevation: 12,
  },
};

const BottomNavigation = () => {
  const navigation = useNavigation();

  const bottomSheetModalRef = useRef<BottomSheetModal>(null);

  const handlePresentModalPress = useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  const handleDismissModalPress = useCallback(() => {
    bottomSheetModalRef.current?.dismiss();
  }, []);

  const handleCreatePost = () => {
    navigation.navigate('CreatePost' as never);
    bottomSheetModalRef.current?.dismiss();
  };

  const handleCreateEvent = () => {
    navigation.navigate('CreateEvent' as never);
    bottomSheetModalRef.current?.dismiss();
  };

  return (
    <>
      <BottomStack.Navigator initialRouteName="CommunityTab" screenOptions={NavigatorScreenOptions}>
        <BottomStack.Screen
          name="CommunityTab"
          component={CommunityStackScreens}
          options={{
            tabBarLabel: 'My Circle',
            tabBarIcon: createTabBarIcon('Community'),
          }}
        />
        <BottomStack.Screen
          name="FeedTab"
          component={FeedStackScreens}
          options={{
            tabBarLabel: 'Feed',
            tabBarIcon: createTabBarIcon('Feed'),
          }}
        />
        <BottomStack.Screen
          name="ProfileTab"
          component={ProfileStackScreens}
          options={{
            tabBarLabel: 'Profile',
            tabBarIcon: createTabBarIcon('Profile'),
          }}
        />
      </BottomStack.Navigator>

      <FloatingActionButton onPress={handlePresentModalPress} />

      <BottomActionModal ref={bottomSheetModalRef}>
        <ActionButton title="Create post" onPress={handleCreatePost} />
        <ActionButton title="Create event" onPress={handleCreateEvent} />
        <ActionButton type='outline' title="Cancel" onPress={handleDismissModalPress} />
      </BottomActionModal>
    </>
  );
};

export default BottomNavigation;
