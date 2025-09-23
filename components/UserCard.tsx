import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { User } from '../models';

import { Layout } from '../styles';
import { COLORS, SPACES } from '../styles/Theme';
import { NavigationProps } from '../types';
import CustomText from './CustomText';

import avatar from '../assets/images/avatar.png';
import eventLocation from '../assets/images/event_location.png';

interface UserCardProps {
  user: User;
}

const UserCard = ({ user }: UserCardProps) => {
  const navigation = useNavigation<NavigationProps<'PublicProfile'>>();

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.navigate('PublicProfile', { user: user._id || '' })}>
        <View style={[Layout.row, Layout.alignCenter]}>
          <View style={styles.image}>
            <Image source={user.avatarUrl ? { uri: user.avatarUrl } : avatar} style={styles.image} />
          </View>
          <View style={SPACES['mLeft-16']}>
            <CustomText style={styles.title}>{user.name || 'No Name'}</CustomText>
            <CustomText style={[styles.text, styles.black]}>{user.industryRole || 'No Industry'}</CustomText>
            <View style={styles.infoContent}>
              <Image source={eventLocation} style={Layout.icon16} />

              <View style={SPACES['mLeft-4']}>
                <CustomText style={styles.text}>{user.locationName || 'No Location'}</CustomText>
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 8,
    marginBottom: 16,
  },
  infoContent: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  image: {
    backgroundColor: COLORS.apricot,
    borderRadius: 100,
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 14,
    color: COLORS.black,
  },
  text: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: COLORS.darkGray,
    marginTop: 4,
  },
  black: {
    color: COLORS.black,
  },
});

export default UserCard;
