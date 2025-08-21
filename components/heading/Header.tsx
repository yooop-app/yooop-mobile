import React from 'react';
import { StyleSheet, View, Image } from 'react-native';

import logo from '../../assets/images/logo.png';
import CustomText from '../CustomText';
import { COLORS } from '../../styles/Theme';

const Header = ({ title }: { title: string }) => {
  return (
    <View style={styles.container}>
      <Image source={logo} style={styles.logo} />

      <CustomText style={styles.title}>{title}</CustomText>

      <View style={styles.hiddenElement} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 64,
    paddingHorizontal: 20,
  },
  title: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 18,
    color: COLORS.black,
  },
  logo: {
    width: 40,
    height: 16,
  },
  hiddenElement: {
    width: 40,
  },
});

export default Header;
