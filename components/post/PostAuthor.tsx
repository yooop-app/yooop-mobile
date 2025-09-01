import { Image, StyleSheet, View } from 'react-native';
import avatar from '../../assets/images/avatar.png';
import { COLORS, SPACES } from '../../styles/Theme';
import CustomText from '../CustomText';
import { Layout } from '../../styles';
import PostTag from './PostTag';

const PostAuthor = () => {
  return (
    <View style={styles.container}>
      <View style={[Layout.row, Layout.alignCenter]}>
        <Image source={avatar} style={styles.image} />

        <View style={SPACES['mLeft-12']}>
          <CustomText style={styles.name}>Miracle Carder</CustomText>
          <CustomText style={styles.timestamp}>45 min ago</CustomText>
        </View>
      </View>

      <PostTag category='hostedEvent' />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  image: {
    width: 32,
    height: 32,
  },
  name: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 14,
    color: COLORS.textBlack,
    marginBottom: 4,
  },
  timestamp: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 12,
    color: COLORS.midGray,
  },
});

export default PostAuthor;
