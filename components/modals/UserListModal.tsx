import React from 'react';
import { StyleSheet, ScrollView, View, Image, TouchableOpacity } from 'react-native';
import { CustomText } from '../index';
import { COLORS, SPACES } from '../../styles/Theme';
import { User } from '../../models';
import { Layout } from '../../styles';
import avatar from '../../assets/images/avatar.png';
import eventLocation from '../../assets/images/event_location.png';

interface UserListModalProps {
  users: User[];
  navigation?: any; // Generic navigation type to work with any screen
}

const UserListModal = ({ users, navigation }: UserListModalProps) => {
  const handleUserPress = (user: User) => {
    if (navigation) {
      navigation.navigate('PublicProfile', { user: user._id || '' });
    }
  };

  return (
    <ScrollView
      style={styles.modalContent}
      showsVerticalScrollIndicator={false}
      bounces={false}
    >
      {users.map((user: User, index: number) => (
        <View key={user._id || index} style={styles.userCard}>
          <TouchableOpacity onPress={() => handleUserPress(user)}>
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
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  modalContent: {
    flex: 1,
  },
  userCard: {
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

export default UserListModal;
