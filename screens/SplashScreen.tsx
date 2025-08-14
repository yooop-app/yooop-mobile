import { useEffect } from 'react';
import { Image, ImageBackground, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../styles/Theme';
import background from '../assets/images/background.png';
import logoText from '../assets/images/logo_text.png';
import { CustomText } from '../components';
import { Layout } from '../styles';

interface SplashScreenProps {
  onFinish: () => void;
}

const SplashScreen = ({ onFinish }: SplashScreenProps) => {
  useEffect(() => {
    const timer = setTimeout(() => onFinish(), 3000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <SafeAreaView edges={['left', 'right']} style={Layout.flex}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <ImageBackground source={background} style={styles.background} resizeMode="cover">
        <Image source={logoText} style={styles.logoText} />
        <CustomText style={styles.text}>Yooop ©&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;All Rights Reserved</CustomText>
      </ImageBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoText: {
    width: 216,
    height: 61,
  },
  text: {
    position: 'absolute',
    bottom: 80,
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 16,
    color: COLORS.black,
  },
});

export default SplashScreen;
