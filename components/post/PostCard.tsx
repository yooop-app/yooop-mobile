import { StyleSheet, View, Image, TouchableOpacity } from 'react-native';
import { COLORS } from '../../styles/Theme';
import CustomText from '../CustomText';
import PostAuthor from './PostAuthor';
import PostActions from './PostActions';
import { Post } from '../../models';
import Layout from '../../styles/Layout';
import repost from '../../assets/images/repost.png';
import { useNavigation } from '@react-navigation/native';
import { NavigationProps } from '../../types';
import postPlaceholder from '../../assets/images/post_placeholder.png';

interface PostCardProps {
  post: Post;
  onPress?: () => void;
  onPressMore?: () => void;
}

const PostCard = ({ post, onPress, onPressMore }: PostCardProps) => {
  const navigation = useNavigation<NavigationProps<'PostDetails'>>();

  return (
    <View style={styles.container}>
      <PostAuthor
        category={post.type}
        authorName={post.author?.name}
        authorAvatar={post.author?.avatarUrl}
        timestamp={post.createdAt}
        onPress={() =>
          navigation.navigate('PublicProfile', {
            user: post?.author?._id as string,
          })
        }
        onPressMore={onPressMore}
      />

      {post.repost && (
        <>
          <View style={[Layout.row, Layout.alignCenter]}>
            <Image source={repost} style={Layout.icon18} />
            <CustomText style={styles.repostText}>Repost</CustomText>
          </View>

          <View style={styles.opacity}>
            <PostAuthor
              category={post.repost.type}
              authorName={post.repost.author?.name}
              authorAvatar={post.repost.author?.avatarUrl}
              timestamp={post.repost.createdAt}
              onPress={() =>
                navigation.navigate('PublicProfile', {
                  user: post?.repost?.author?._id as string,
                })
              }
            />
          </View>

          <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
            <CustomText style={styles.title}>{post.repost.title}</CustomText>

            <Image
              source={post.repost.mediaUrls && post.repost.mediaUrls.length > 0 ? { uri: post.repost.mediaUrls[0] } : postPlaceholder}
              style={styles.image}
              resizeMode="cover"
            />

            <CustomText style={styles.text}>{post.repost.content}</CustomText>
          </TouchableOpacity>

          <View style={styles.separator} />

          <PostActions
            postId={post._id}
            repostId={post.repost._id}
            likes={post.likeCount}
            likedBy={post.likes || []}
            comments={post.commentCount}
            repostsBy={post.repostsBy}
            shares={post.repostsBy?.length || 0}
          />
        </>
      )}

      {!post.repost && (
        <>
          <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
            <CustomText style={styles.title}>{post.title}</CustomText>

            <Image
              source={post.mediaUrls && post.mediaUrls.length > 0 ? { uri: post.mediaUrls[0] } : postPlaceholder}
              style={styles.image}
              resizeMode="cover"
            />

            <CustomText style={styles.text}>{post.content}</CustomText>
          </TouchableOpacity>

          <View style={styles.separator} />

          <PostActions
            postId={post._id}
            likes={post.likeCount}
            likedBy={post.likes || []}
            comments={post.commentCount}
            repostsBy={post.repostsBy}
            shares={post.repostsBy?.length || 0}
          />
        </>
      )}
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
  repostText: {
    marginVertical: 8,
    marginLeft: 8,
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: COLORS.midGray,
  },
  separator: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.lightGray,
    marginTop: 12,
    marginBottom: 12,
  },
  opacity: {
    opacity: 0.5,
  },
});

export default PostCard;
