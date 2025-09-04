import { Image, StyleSheet, View } from 'react-native';
import { COLORS, SPACES } from '../../styles/Theme.ts';
import CustomText from '../CustomText.tsx';
import { Layout } from '../../styles';
import jobIcon from '../../assets/images/job_icon.png';
import PostTag from './PostTag.tsx';
import { Post } from '../../models';
import { getTimeAgo } from '../../utils';
import avatar from "../../assets/images/avatar.png";

interface FundingCardProps {
  post: Post;
}

const FundingCard = ({ post }: FundingCardProps) => {
  return (
    <View style={styles.container}>
      <View style={[Layout.row, Layout.alignStart, Layout.justifyBetween, SPACES['mBottom-16']]}>

        <View style={[Layout.row, Layout.alignCenter]}>
          <Image
            source={post.mediaUrls ? { uri: post.mediaUrls[0] } : jobIcon}
            style={styles.image}
            resizeMode="contain"
          />

          <View style={SPACES['mLeft-12']}>
            <CustomText style={styles.name}>{post.author?.name || 'Company'}</CustomText>
            <CustomText style={styles.timestamp}>{getTimeAgo(post.createdAt)}</CustomText>
          </View>
        </View>

        <PostTag category='funding'/>

      </View>
      <CustomText style={styles.name}>{post.title}</CustomText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    shadowColor: COLORS.black,
    shadowOffset: {
      width: 0,
      height: -1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8.0,
    elevation: 12,
  },
  image: {
    borderRadius: 16,
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    backgroundColor: COLORS.white,
  },
  name: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: COLORS.textBlack,
    marginBottom: 4,
  },
  timestamp: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 12,
    color: COLORS.midGray,
  }
});

export default FundingCard;
