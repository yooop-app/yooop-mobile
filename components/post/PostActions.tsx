import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Layout } from '../../styles';
import like from '../../assets/images/like.png';
import likeActive from '../../assets/images/like_active.png';
import comment from '../../assets/images/comment.png';
import commentActive from '../../assets/images/comment_active.png';
import repost from '../../assets/images/repost.png';
import repostActive from '../../assets/images/repost_active.png';
import CustomText from '../CustomText';
import { COLORS } from '../../styles/Theme';
import { useAddComment, useFetchPostComments, useFetchPostLikes, useFetchPostReposts, useLikePost, useRepostPost } from '../../hooks';
import { useEffect, useState, useRef, useCallback } from 'react';
import { User } from '../../models';
import { useAtom } from 'jotai/index';
import { sessionStore } from '../../store';
import { UserListModal, BottomActionModal, CommentsModal } from '../modals';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useNavigation } from '@react-navigation/native';
import { NavigationProps } from '../../types';
import Toast from 'react-native-toast-message';

interface PostActionsProps {
  postId: string;
  repostId?: string;
  likes?: number;
  comments?: number;
  shares?: number;
  likedBy?: User[];
  repostsBy?: User[];
  onRepost?: () => void;
}

const PostActions = ({ postId, repostId, onRepost, likes = 0, comments = 0, shares = 0, likedBy = [] }: PostActionsProps) => {
  const navigation = useNavigation<NavigationProps<'PublicProfile'>>();
  const [currentUser] = useAtom(sessionStore);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);
  const [repostCount, setRepostCount] = useState(shares);
  const [commentCount, setCommentCount] = useState(comments);
  const bottomSheetLikeModalRef = useRef<BottomSheetModal>(null);
  const bottomSheetCommentsModalRef = useRef<BottomSheetModal>(null);
  const bottomSheetRepostModalRef = useRef<BottomSheetModal>(null);
  const { mutate: likePost } = useLikePost();
  const { mutate: repostPost } = useRepostPost();
  const { mutate: addComment } = useAddComment();
  const { data: postLikes, refetch: postLikesRefetch } = useFetchPostLikes(postId);
  const { data: postReposts, refetch: postRepostsRefetch } = useFetchPostReposts(postId);
  const { data: postComments, refetch: postCommentsRefetch } = useFetchPostComments(postId);

  useEffect(() => {
    if (currentUser && likedBy.length > 0) {
      const userLiked = likedBy.some(user => user._id === currentUser._id);
      setIsLiked(userLiked);
    }
  }, [currentUser, likedBy]);

  const handleLikePress = () => {
    likePost(postId, {
      onSuccess: () => {
        setIsLiked(!isLiked);
        setLikeCount(prev => (isLiked ? prev - 1 : prev + 1));
        postLikesRefetch();
      },
    });
  };

  const handleRepostPress = () => {
    const content = 'Repost';
    const id = repostId ? repostId : postId;
    repostPost(
      { id, content },
      {
        onSuccess: () => {
          setRepostCount(prev => prev + 1);
          Toast.show({
            type: 'success',
            text1: 'Reposted successfully',
          });
          postRepostsRefetch();
          // onRepost!();
        },
      }
    );
  };

  const handleCommentAdded = (content: string) => {
    addComment(
      { postId, content },
      {
        onSuccess: () => {
          setCommentCount(prev => prev + 1);
          postCommentsRefetch();
        },
      }
    );
  };

  const handleCommentsDeleteRefetch = () => {
    setCommentCount(prev => prev - 1);
    postCommentsRefetch();
  };

  const handleLikesModalPress = useCallback(() => {
    bottomSheetLikeModalRef.current?.present();
  }, []);

  const handleRepostModalPress = useCallback(() => {
    bottomSheetRepostModalRef.current?.present();
  }, []);

  const handleCommentsModalPress = useCallback(() => {
    bottomSheetCommentsModalRef.current?.present();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.action}>
        <TouchableOpacity onPress={handleLikePress}>
          <Image source={isLiked ? likeActive : like} style={Layout.icon24} />
        </TouchableOpacity>

        <TouchableOpacity onPress={handleLikesModalPress} hitSlop={{ top: 8, bottom: 8 }}>
          <CustomText style={styles.actionText}>{likeCount}</CustomText>
        </TouchableOpacity>
      </View>

      <View style={styles.action}>
        <TouchableOpacity style={[Layout.row, Layout.alignCenter]} onPress={handleCommentsModalPress}>
          <Image source={commentCount > 0 ? commentActive : comment} style={Layout.icon24} />
          <CustomText style={styles.actionText}>{commentCount}</CustomText>
        </TouchableOpacity>
      </View>

      <View style={styles.action}>
        <TouchableOpacity onPress={handleRepostPress}>
          <Image source={repostCount > 0 ? repostActive : repost} style={Layout.icon24} />
        </TouchableOpacity>

        <TouchableOpacity onPress={handleRepostModalPress} hitSlop={{ top: 8, bottom: 8 }}>
          <CustomText style={styles.actionText}>{repostCount}</CustomText>
        </TouchableOpacity>
      </View>

      <BottomActionModal actionTitle={`Celebrations (${postLikes?.results?.length || 0})`} ref={bottomSheetLikeModalRef}>
        <UserListModal users={postLikes?.results || []} navigation={navigation} />
      </BottomActionModal>

      <BottomActionModal actionTitle={`Comments (${postComments?.results?.length || 0})`} ref={bottomSheetCommentsModalRef}>
        <CommentsModal comments={postComments?.results || []} onSend={handleCommentAdded} refetchComments={handleCommentsDeleteRefetch} />
      </BottomActionModal>

      <BottomActionModal actionTitle={`Reposts (${postReposts?.results?.length || 0})`} ref={bottomSheetRepostModalRef}>
        <UserListModal users={postReposts?.results || []} navigation={navigation} />
      </BottomActionModal>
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
    marginRight: 16,
  },
  actionText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 12,
    color: COLORS.darkGray,
    textAlign: 'center',
    width: 32,
  },
});

export default PostActions;
