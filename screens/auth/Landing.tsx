import { StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../styles/Theme';
import { CustomText } from '../../components';

const Landing = () => {
  return (
    <SafeAreaView>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <CustomText>Landing Screen</CustomText>
    </SafeAreaView>
  );
};

export default Landing;
