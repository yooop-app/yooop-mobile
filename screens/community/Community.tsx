import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '../../components';
import { Layout } from '../../styles';

const Community = () => {
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
      <Header title="Community" />
    </SafeAreaView>
  );
};

export default Community;
