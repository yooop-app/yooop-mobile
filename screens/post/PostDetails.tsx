import { View, ScrollView, Image, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CustomText, HeaderNavigation } from '../../components';
import { Layout } from '../../styles';
import { COLORS, SPACES } from '../../styles/Theme';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../types/navigationTypes';
import { useFetchPost } from '../../hooks/feed';
import ScreenLoading from '../ScreenLoading';
import postPlaceholder from '../../assets/images/post_placeholder.png';
import Video from 'react-native-video';
import LinearGradient from 'react-native-linear-gradient';

type PostDetailsRouteProp = RouteProp<RootStackParamList, 'PostDetails'>;

const PostDetails = () => {
  const route = useRoute<PostDetailsRouteProp>();
  const { postId } = route.params;

  // Fetch post data using the new hook
  const { data: postData, isLoading: isPostLoading, error: postError } = useFetchPost(postId);
  const post = postData?.results?.post;

  const hasVideo = (urls: string[] | undefined) => Array.isArray(urls) && urls.some(url => /\.(mp4|mov)$/i.test(url));

  const postHasVideo = hasVideo(post?.mediaUrls);

  // Show loading screen while fetching post data
  if (isPostLoading) {
    return <ScreenLoading />;
  }

  // Show error state if post fetch failed
  if (postError || !post) {
    return (
      <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
        <HeaderNavigation title="Post details" />
        <View style={[Layout.flex, Layout.centered, SPACES['p-20']]}>
          <CustomText style={styles.errorText}>Failed to load post details. Please try again.</CustomText>
          <CustomText style={[styles.errorText, { marginTop: 10, fontSize: 12 }]}>Post ID: {postId}</CustomText>
          {postError && <CustomText style={[styles.errorText, { marginTop: 10, fontSize: 12 }]}>Error: {postError.message}</CustomText>}
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
      <HeaderNavigation title="Post details" />

      <ScrollView style={Layout.safePadding}>
        <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} colors={[COLORS.pink, COLORS.peach]} style={styles.imageContainer}>
          {postHasVideo ? (
            <Video
              source={post.mediaUrls && post.mediaUrls.length > 0 ? { uri: post.mediaUrls[0] } : postPlaceholder}
              style={styles.image}
              resizeMode={post.mediaUrls && post.mediaUrls.length > 0 ? 'contain' : 'cover'}
              paused={false}
              muted={false}
              repeat={true}
              controls={true}
            />
          ) : (
            <Image
              source={post.mediaUrls && post.mediaUrls.length > 0 ? { uri: post.mediaUrls[0] } : postPlaceholder}
              style={styles.image}
              resizeMode={post.mediaUrls && post.mediaUrls.length > 0 ? 'contain' : 'cover'}
            />
          )}
        </LinearGradient>

        <CustomText style={styles.title}>{post.title}</CustomText>

        <View style={styles.separator} />

        {/* {post.videoUrl && (
          <>
            <YTPlayer videoId={Utils.extractYouTubeVideoId(post.videoUrl as string)} />
            <View style={styles.separator} />
          </>
        )} */}

        <CustomText style={styles.subtitle}>Description</CustomText>
        <CustomText style={styles.description}>{post.content}</CustomText>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  imageContainer: {
    width: '100%',
    height: 300,
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 300,
  },
  separator: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.lightGray,
    marginTop: 12,
    marginBottom: 12,
  },
  title: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 18,
    color: COLORS.textBlack,
  },
  subtitle: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 14,
    color: COLORS.textBlack,
    marginBottom: 8,
  },
  description: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: COLORS.textBlack,
    lineHeight: 20,
  },
  organizerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  organizerLogo: {
    borderRadius: 16,
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    backgroundColor: COLORS.lightGray,
  },
  attendeesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  attendeesAvatars: {
    flexDirection: 'row',
    marginRight: 12,
  },
  attendeeAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  overlappingAvatar: {
    marginLeft: -8,
  },
  attendeesText: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: COLORS.textBlack,
  },
  errorText: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 16,
    color: COLORS.textBlack,
    textAlign: 'center',
  },
});

export default PostDetails;
