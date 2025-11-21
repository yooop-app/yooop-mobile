import { StyleSheet, View, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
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
import postPlaceholder from '../../assets/images/post_placeholder.png';
import LinearGradient from 'react-native-linear-gradient';
import Video from 'react-native-video';
import { useState } from 'react';

interface EventCardProps {
  post: Post;
}

const EventCard = ({ post }: EventCardProps) => {
  const navigation = useNavigation<NavigationProps<'EventDetails'>>();

  const handlePress = () => {
    navigation.navigate('EventDetails', { postId: post.repost ? post.repost._id : post._id });
  };

  const hasVideo = (urls: string[] | undefined) => Array.isArray(urls) && urls.some(url => /\.(mp4|mov)$/i.test(url));

  const [videoLoading, setVideoLoading] = useState<Boolean>(true);

  const postHasVideo = hasVideo(post?.mediaUrls);
  const repostHasVideo = hasVideo(post?.repost?.mediaUrls);

  return (
    <View style={styles.container}>
      <PostAuthor
        category={post.type}
        authorName={post?.author?.name}
        authorAvatar={post?.author?.avatarUrl}
        timestamp={post.createdAt}
        onPress={() =>
          navigation.navigate('PublicProfile', {
            user: post?.author?._id as string,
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
          <TouchableOpacity onPress={handlePress} activeOpacity={0.7}>
            <CustomText style={styles.title}>{post.repost.title}</CustomText>

            <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} colors={[COLORS.pink, COLORS.peach]} style={styles.imageContainer}>
              {repostHasVideo ? (
                <View pointerEvents="none">
                  <Video
                    source={post.repost.mediaUrls && post.repost.mediaUrls.length > 0 ? { uri: post.repost.mediaUrls[0] } : postPlaceholder}
                    style={styles.image}
                    resizeMode={post.repost.mediaUrls && post.repost.mediaUrls.length > 0 ? 'contain' : 'cover'}
                    paused={true}
                    muted={true}
                    repeat={false}
                    controls={false}
                  />
                </View>
              ) : (
                <Image
                  source={post.repost.mediaUrls && post.repost.mediaUrls.length > 0 ? { uri: post.repost.mediaUrls[0] } : postPlaceholder}
                  style={styles.image}
                  resizeMode={post.repost.mediaUrls && post.repost.mediaUrls.length > 0 ? 'contain' : 'cover'}
                />
              )}
            </LinearGradient>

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
            likedBy={post.likes || []}
            comments={post.commentCount}
            repostsBy={post.repostsBy}
            shares={post.repostsBy?.length || 0}
          />
        </>
      )}

      {!post.repost && (
        <>
          <TouchableOpacity onPress={handlePress} activeOpacity={0.7}>
            <CustomText style={styles.title}>{post.title}</CustomText>

            <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} colors={[COLORS.pink, COLORS.peach]} style={styles.imageContainer}>
              {postHasVideo ? (
                <View pointerEvents="none">
                  <Video
                    source={post.mediaUrls && post.mediaUrls.length > 0 ? { uri: post.mediaUrls[0] } : postPlaceholder}
                    style={styles.image}
                    resizeMode={post.mediaUrls && post.mediaUrls.length > 0 ? 'contain' : 'cover'}
                    paused={true}
                    muted={true}
                    repeat={false}
                    controls={false}
                    onLoadStart={() => setVideoLoading(true)}
                    onLoad={() => setVideoLoading(false)}
                    onBuffer={({ isBuffering }) => setVideoLoading(isBuffering)}
                  />

                  {videoLoading && (
                    <View style={styles.loaderContainer}>
                      <ActivityIndicator size="large" color={COLORS.white} />
                    </View>
                  )}
                </View>
              ) : (
                <Image
                  source={post.mediaUrls && post.mediaUrls.length > 0 ? { uri: post.mediaUrls[0] } : postPlaceholder}
                  style={styles.image}
                  resizeMode={post.mediaUrls && post.mediaUrls.length > 0 ? 'contain' : 'cover'}
                />
              )}
            </LinearGradient>

            <CustomText style={styles.text} numberOfLines={5}>
              {post.content}
            </CustomText>

            <PostEventInfo post={post} />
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
  imageContainer: {
    width: '100%',
    height: 300,
    borderRadius: 8,
  },
  image: {
    width: '100%',
    height: 300,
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
  loaderContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
});

export default EventCard;
