import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '../../components';
import { Layout } from '../../styles';

const Feed = () => {
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
      <Header title="My Feed" />
    </SafeAreaView>
  );
};

export default Feed;
