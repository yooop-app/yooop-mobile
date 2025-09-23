import { StyleSheet, View, Image, TouchableOpacity } from 'react-native';
import { COLORS } from '../../styles/Theme';
import CustomText from '../CustomText';
import PostAuthor from './PostAuthor';
import PostEventInfo from './PostEventInfo';
import PostActions from './PostActions';
import { Post } from '../../models';
import { useNavigation } from '@react-navigation/native';
import { NavigationProps } from '../../types/navigationTypes';

interface EventCardProps {
  post: Post;
}

const EventCard = ({ post }: EventCardProps) => {
  const navigation = useNavigation<NavigationProps<'EventDetails'>>();

  const handlePress = () => {
    navigation.navigate('EventDetails', { postId: post._id });
  };

  return (
    <TouchableOpacity style={styles.container} onPress={handlePress} activeOpacity={0.7}>
      <PostAuthor
        category={post.type}
        authorName={post.isPostByAdmin ? post?.adminAuthor?.name : post?.author?.name}
        authorAvatar={post.isPostByAdmin ? post?.adminAuthor?.avatarUrl : post?.author?.avatarUrl}
        timestamp={post.createdAt}
      />
      <CustomText style={styles.title}>
        {post.title}
      </CustomText>

      {post.mediaUrls && post.mediaUrls.length > 0 ? (
        <Image
          source={{ uri: post.mediaUrls[0] }}
          style={styles.image}
          resizeMode="cover"
        />
      ) : (
        <View style={styles.image} />
      )}

      <CustomText style={styles.text} numberOfLines={5}>
        {post.content}
      </CustomText>

      <PostEventInfo post={post} />
      <View style={styles.separator} />
      <PostActions
        postId={post._id}
        likes={post.likeCount}
        comments={post.commentCount}
        shares={post.repostsBy?.length || 0}
        likedBy={post.likes || []}
      />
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

export default EventCard;
