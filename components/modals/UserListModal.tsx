import React from 'react';
import { StyleSheet, View, Image, TouchableOpacity } from 'react-native';
import { CustomText } from '../index';
import { COLORS, SPACES } from '../../styles/Theme';
import { User } from '../../models';
import { Layout } from '../../styles';
import avatar from '../../assets/images/avatar.png';
import eventLocation from '../../assets/images/event_location.png';
import { FlatList } from 'react-native-gesture-handler';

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
    <View style={styles.container}>
      <FlatList
        showsVerticalScrollIndicator={false}
        bounces={false}
        data={users}
        renderItem={({ item, index }: any) => (
          <View key={item._id || index} style={styles.userCard}>
            <TouchableOpacity onPress={() => handleUserPress(item)}>
              <View style={[Layout.row, Layout.alignCenter]}>
                <View style={styles.image}>
                  <Image source={item.avatarUrl ? { uri: item.avatarUrl } : avatar} style={styles.image} />
                </View>
                <View style={SPACES['mLeft-16']}>
                  <CustomText style={styles.title}>{item.name || 'No Name'}</CustomText>
                  <CustomText style={styles.text}>{item.industryRole || 'No Industry'}</CustomText>
                  <View style={styles.infoContent}>
                    <Image source={eventLocation} style={Layout.icon16} />
                    <View style={SPACES['mLeft-4']}>
                      <CustomText style={styles.text}>{item.locationName || 'No Location'}</CustomText>
                    </View>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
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
    color: COLORS.textBlack,
  },
  text: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: COLORS.textBlack,
    marginTop: 4,
  },
});

export default UserListModal;
