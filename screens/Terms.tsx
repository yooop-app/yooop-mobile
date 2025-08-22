import { SafeAreaView } from 'react-native-safe-area-context';
import { CustomText, HeaderNavigation } from '../components';
import { Layout } from '../styles';
import { ScrollView, View } from 'react-native';

const Terms = () => {
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
      <HeaderNavigation title="Terms and Conditions" />

      <ScrollView>
        <View style={Layout.safePadding}>
          <CustomText>Terms and Conditions</CustomText>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Terms;
