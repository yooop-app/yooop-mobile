import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Layout } from '../../styles';
import like from '../../assets/images/like.png';
import comment from '../../assets/images/comment.png';
import repost from '../../assets/images/repost.png';
import CustomText from '../CustomText';
import { COLORS, SPACES } from '../../styles/Theme';

interface PostActionsProps {
  likes?: number;
  comments?: number;
  shares?: number;
}

const PostActions = ({ likes = 0, comments = 0, shares = 0 }: PostActionsProps) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.action} onPress={() => ''}>
        <Image source={like} style={Layout.icon24} />
        <CustomText style={styles.actionText}>{likes}</CustomText>
      </TouchableOpacity>

      <TouchableOpacity style={styles.action} onPress={() => ''}>
        <Image source={comment} style={Layout.icon24} />
        <CustomText style={styles.actionText}>{comments}</CustomText>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.action, SPACES['mRight-0']]} onPress={() => ''}>
        <Image source={repost} style={Layout.icon24} />
        <CustomText style={styles.actionText}>{shares}</CustomText>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 24,
  },
  actionText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 12,
    color: COLORS.darkGray,
    marginLeft: 12,
  },
});

export default PostActions;
