import React from 'react';
import { StyleSheet, View, Image, TouchableOpacity } from 'react-native';

import logo from '../../assets/images/logo.png';
import CustomText from '../CustomText';
import { COLORS } from '../../styles/Theme';
import { Layout } from '../../styles';
import settings from '../../assets/images/settings.png';
import { useNavigation } from '@react-navigation/native';
import { NavigationProps } from '../../types';

const Header = ({ title }: { title: string }) => {
  const navigation = useNavigation<NavigationProps<'Header'>>();

  const handleLogoPress = () => {
    navigation.navigate('BottomNavigation', {
      screen: 'FeedTab' as any,
      params: {
        screen: 'Feed',
      },
    });
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handleLogoPress}>
        <Image source={logo} style={styles.logo}/>
      </TouchableOpacity>

      <CustomText style={styles.title}>{title}</CustomText>

      {title === 'My Profile' ? (
        <TouchableOpacity style={[styles.hiddenElement, Layout.alignEnd]}
                          onPress={() => navigation.navigate('Settings')}>
          <Image source={settings} style={Layout.icon24}/>
        </TouchableOpacity>
      ) : (
        <View style={styles.hiddenElement}/>
      )}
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
