import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, CustomText } from '../../components';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../../styles/Theme';
import { useNavigation } from '@react-navigation/native';
import { NavigationProps } from '../../types';
import { Layout } from '../../styles';
import mail from '../../assets/images/mail.png';

const ForgotPasswordSuccess = () => {
  const navigation = useNavigation<NavigationProps<'ForgotPasswordSuccess'>>();

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
      <View style={[Layout.flex, Layout.safePadding]}>
        <View style={[Layout.flex, Layout.centered]}>
          <Image source={mail} style={styles.image} />

          <View style={styles.content}>
            <CustomText style={styles.title}>We have sent you password reset instructions</CustomText>
          </View>

          <Button title="Back to Step in" onPress={() => navigation.navigate('Login')} />

          <CustomText style={styles.info}>
            Don't get the email?&nbsp;
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <CustomText style={styles.link}>Send email again</CustomText>
            </TouchableOpacity>
          </CustomText>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  content: {
    marginTop: 40,
    marginBottom: 40,
  },
  title: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 24,
    color: COLORS.black,
    textAlign: 'center',
  },
  image: {
    width: 160,
    height: 160,
  },
  info: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 16,
    color: COLORS.black,
    marginTop: 178,
    textAlign: 'center',
  },
  link: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: COLORS.lightBlue,
    textDecorationLine: 'underline',
    marginBottom: -3,
  },
});

export default ForgotPasswordSuccess;
