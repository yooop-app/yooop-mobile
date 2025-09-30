import { StyleSheet, View, Image, TouchableOpacity } from 'react-native';
import { COLORS } from '../../styles/Theme';
import CustomText from '../CustomText';
import PostAuthor from './PostAuthor';
import PostEventInfo from './PostEventInfo';
import PostActions from './PostActions';
import { Post } from '../../models';
import { useNavigation } from '@react-navigation/native';
import { NavigationProps } from '../../types/navigationTypes';
import Layout from '../../styles/Layout.ts';
import repost from '../../assets/images/repost.png';

interface EventCardProps {
  post: Post;
}

const EventCard = ({ post }: EventCardProps) => {
  const navigation = useNavigation<NavigationProps<'EventDetails'>>();

  const handlePress = () => {
    navigation.navigate('EventDetails', { postId: post.repost ? post.repost._id : post._id });
  };

  return (
    <View style={styles.container}>
      <PostAuthor
        category={post.type}
        authorName={post.isPostByAdmin ? post?.adminAuthor?.name : post?.author?.name}
        authorAvatar={post.isPostByAdmin ? post?.adminAuthor?.avatarUrl : post?.author?.avatarUrl}
        timestamp={post.createdAt}
        onPress={() =>
          navigation.navigate('PublicProfile', {
            user: post.isPostByAdmin ? (post?.adminAuthor?._id as string) : (post?.author?._id as string),
          })
        }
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
              authorName={post.repost.isPostByAdmin ? post?.repost.adminAuthor?.name : post.repost.author?.name}
              authorAvatar={post.repost.isPostByAdmin ? post?.repost.adminAuthor?.avatarUrl : post.repost.author?.avatarUrl}
              timestamp={post.repost.createdAt}
              onPress={() =>
                navigation.navigate('PublicProfile', {
                  user: post?.repost?.isPostByAdmin ? (post?.repost?.adminAuthor?._id as string) : (post?.repost?.author?._id as string),
                })
              }
            />
          </View>
          <TouchableOpacity onPress={handlePress} activeOpacity={0.7}>
            <CustomText style={styles.title}>{post.repost.title}</CustomText>

            {post.repost.mediaUrls && post.repost.mediaUrls.length > 0 ? (
              <Image source={{ uri: post.repost.mediaUrls[0] }} style={styles.image} resizeMode="cover" />
            ) : (
              <View style={styles.image} />
            )}

            <CustomText style={styles.text} numberOfLines={5}>
              {post.repost.content}
            </CustomText>

            <PostEventInfo post={post.repost} />
          </TouchableOpacity>

          <View style={styles.separator} />

          <PostActions
            postId={post._id}
            repostId={post.repost._id}
            likes={post.likeCount}
            comments={post.commentCount}
            shares={post.repostsBy?.length || 0}
            likedBy={post.likes || []}
          />
        </>
      )}

      {!post.repost && (
        <>
          <TouchableOpacity onPress={handlePress} activeOpacity={0.7}>
            <CustomText style={styles.title}>{post.title}</CustomText>

            {post.mediaUrls && post.mediaUrls.length > 0 ? (
              <Image source={{ uri: post.mediaUrls[0] }} style={styles.image} resizeMode="cover" />
            ) : (
              <View style={styles.image} />
            )}

            <CustomText style={styles.text} numberOfLines={5}>
              {post.content}
            </CustomText>

            <PostEventInfo post={post} />
          </TouchableOpacity>

          <View style={styles.separator} />

          <PostActions
            postId={post._id}
            likes={post.likeCount}
            comments={post.commentCount}
            shares={post.repostsBy?.length || 0}
            likedBy={post.likes || []}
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

export default EventCard;
