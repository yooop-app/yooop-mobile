import { StyleSheet, View, Image, TouchableOpacity } from 'react-native';
import { COLORS } from '../../styles/Theme';
import CustomText from '../CustomText';
import PostAuthor from './PostAuthor';
import PostActions from './PostActions';
import { Post } from '../../models';

interface PostCardProps {
  post: Post;
  onPress?: () => void;
  onLongPress?: () => void;
}

const PostCard = ({ post, onPress, onLongPress }: PostCardProps) => {
  return (
    <TouchableOpacity onPress={onPress} onLongPress={onLongPress} delayLongPress={300} activeOpacity={0.7} style={styles.container}>
      <PostAuthor
        category={post.type}
        authorName={post.isPostByAdmin ? post?.adminAuthor?.name : post.author?.name}
        authorAvatar={post.isPostByAdmin ? post?.adminAuthor?.avatarUrl : post.author?.avatarUrl}
        timestamp={post.createdAt}
      />
      <CustomText style={styles.title}>{post.title}</CustomText>

      {post.mediaUrls && post.mediaUrls.length > 0 ? (
        <Image source={{ uri: post.mediaUrls[0] }} style={styles.image} resizeMode="cover" />
      ) : (
        <View style={styles.image} />
      )}

      <CustomText style={styles.text}>{post.content}</CustomText>

      <View style={styles.separator} />
      <PostActions postId={post._id} likes={post.likeCount} comments={post.commentCount} shares={post.repostsBy?.length || 0} likedBy={post.likes || []} />
    </TouchableOpacity>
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
    elevation: 4,
  },
  image: {
    width: '100%',
    height: 175,
    backgroundColor: COLORS.lightGray,
    borderRadius: 8,
  },
  title: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: COLORS.textBlack,
    marginBottom: 12,
  },
  text: {
    marginTop: 12,
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: COLORS.textBlack,
  },
  separator: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.lightGray,
    marginTop: 12,
    marginBottom: 12,
  },
});

export default PostCard;
