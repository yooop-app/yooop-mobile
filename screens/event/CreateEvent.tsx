import { SafeAreaView } from 'react-native-safe-area-context';
import { HeaderNavigation } from '../../components';
import { Layout } from '../../styles';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { View } from 'react-native';

const CreateEvent = () => {
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
      <HeaderNavigation title="Create event" />

      <KeyboardAwareScrollView>
        <View style={Layout.safePadding}></View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default CreateEvent;
