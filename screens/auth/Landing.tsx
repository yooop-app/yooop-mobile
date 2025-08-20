import { SafeAreaView } from 'react-native-safe-area-context';
import { Layout } from '../../styles';
import { Image, ImageBackground, ScrollView, StyleSheet, View } from 'react-native';
import background from '../../assets/images/background_inverted.png';
import { Button, CustomText } from '../../components';
import { COLORS, SPACES } from '../../styles/Theme';
import landingImage from '../../assets/images/landing_image.png';
import { useNavigation } from '@react-navigation/native';
import { NavigationProps } from '../../types/navigationTypes';

const Landing = () => {
  const navigation = useNavigation<NavigationProps<'Landing'>>();

  return (
    <SafeAreaView edges={['left', 'right']} style={Layout.flex}>
      <ImageBackground source={background} style={Layout.flex} resizeMode="cover">
        <ScrollView contentContainerStyle={[Layout.flexGrow, styles.pageOffset]}>
          <View style={SPACES['mBottom-32']}>
            <Image source={landingImage} style={styles.image} />
          </View>

          <View style={Layout.safePaddingHorizontal}>
            <CustomText style={styles.title}>{'Empower Your Future:\n Connect, Learn, and Grow'}</CustomText>
            <CustomText style={styles.subtitle}>
              {'The world’s largest global community for women to\n connect, collaborate and create new opportunities.'}
            </CustomText>

            <Button title="Step up" onPress={() => navigation.navigate('Register')} />
            <Button type="outline" title="Step in" onPress={() => navigation.navigate('Login')} />
          </View>
        </ScrollView>
      </ImageBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  title: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 24,
    color: COLORS.black,
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: COLORS.darkGray,
    textAlign: 'center',
    marginBottom: 32,
  },
  image: {
    width: '100%',
    height: 396,
  },
  pageOffset: {
    paddingTop: 80,
    paddingBottom: 20,
  },
});

export default Landing;
