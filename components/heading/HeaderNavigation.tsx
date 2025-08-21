import React from 'react';
import { StyleSheet, View, Image, TouchableOpacity } from 'react-native';

import { useNavigation } from '@react-navigation/native';

import arrowLeft from '../../assets/images/arrow_left.png';
import { NavigationProps } from '../../types';
import { COLORS } from '../../styles/Theme';
import CustomText from '../CustomText';

interface HeaderNavProps {
  title: string;
  onBackPress?: () => void;
}

const HeaderNavigation = ({ title, onBackPress }: HeaderNavProps) => {
  const navigation = useNavigation<NavigationProps<'HeaderNavigation'>>();

  return (
    <View style={styles.container}>
      <TouchableOpacity
        hitSlop={{ top: 16, left: 16, bottom: 16, right: 16 }}
        onPress={() => (!onBackPress ? navigation.goBack() : onBackPress())}>
        <Image source={arrowLeft} style={styles.icon} />
      </TouchableOpacity>
      <CustomText style={styles.title}>{title}</CustomText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 64,
    paddingHorizontal: 20,
  },
  title: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 18,
    color: COLORS.black,
    marginLeft: 16,
  },
  icon: {
    width: 24,
    height: 24,
  },
});

export default HeaderNavigation;
