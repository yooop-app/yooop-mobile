import { StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../styles/Theme';
import { CustomText } from '../../components';

const Register = () => {
  return (
    <SafeAreaView>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <CustomText>Register Screen</CustomText>
    </SafeAreaView>
  );
};

export default Register;
