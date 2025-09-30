import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import avatar from '../../assets/images/avatar.png';
import { COLORS, SPACES } from '../../styles/Theme';
import CustomText from '../CustomText';
import { Layout } from '../../styles';
import PostTag from './PostTag';
import { getTimeAgo } from '../../utils';

interface PostAuthorProps {
  category: string;
  authorName?: string;
  authorAvatar?: string;
  timestamp?: string;
  onPress?: () => void;
}

const PostAuthor = ({ category, authorName, authorAvatar, timestamp, onPress }: PostAuthorProps) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View style={[Layout.row, Layout.alignCenter]}>
        <Image
          source={authorAvatar ? { uri: authorAvatar } : avatar}
          style={styles.image}
        />

        <View style={SPACES['mLeft-12']}>
          <CustomText style={styles.name}>
            {authorName || ''}
          </CustomText>
          <CustomText style={styles.timestamp}>
            {timestamp ? getTimeAgo(timestamp) : ''}
          </CustomText>
        </View>
      </View>

      <PostTag category={category} />
    </TouchableOpacity>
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
    borderRadius: 16,
    backgroundColor: COLORS.lightGray,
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
