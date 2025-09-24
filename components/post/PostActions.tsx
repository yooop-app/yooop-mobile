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
import { useLikePost, useRepostPost } from '../../hooks';
import { useEffect, useState, useRef, useCallback } from 'react';
import { User } from '../../models';
import { useAtom } from 'jotai/index';
import { sessionStore } from '../../store';
import { UserListModal, BottomActionModal, CommentsModal } from '../modals';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useNavigation } from '@react-navigation/native';
import { NavigationProps } from '../../types';

interface PostActionsProps {
  postId: string;
  repostId?: string;
  likes?: number;
  comments?: number;
  shares?: number;
  likedBy?: User[];
  repostsBy?: User[];
}

const PostActions = ({
                       postId,
                       repostId,
                       likes = 0,
                       comments = 0,
                       shares = 0,
                       likedBy = [],
                       repostsBy = []
                     }: PostActionsProps) => {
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
        setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
      }
    });
  };

  const handleRepostPress = () => {
    const content = 'Repost'
    const id = repostId ? repostId : postId;
    repostPost({ id, content },
      {
        onSuccess: () => {
          setRepostCount(prev => prev + 1);
        }
      });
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

  const handleCommentAdded = useCallback(() => {
    setCommentCount(prev => prev + 1);
    bottomSheetCommentsModalRef.current?.dismiss();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.action}>
        <TouchableOpacity
          onPress={handleLikePress}>
          <Image
            source={isLiked ? likeActive : like}
            style={Layout.icon24}
          />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            if (likedBy && likedBy.length > 0) {
              handleLikesModalPress()
            }
          }}>
          <CustomText style={styles.actionText}>
            {likeCount}
          </CustomText>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.action} onPress={() => {
        handleCommentsModalPress()
      }}>
        <Image source={commentCount > 0 ? commentActive : comment} style={Layout.icon24}/>
        <CustomText style={styles.actionText}>{commentCount}</CustomText>
      </TouchableOpacity>


      <View style={styles.action}>
        <TouchableOpacity
          onPress={handleRepostPress}>
          <Image
            source={repostCount > 0 ? repostActive : repost}
            style={Layout.icon24}
          />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            if (repostCount > 0) {
              handleRepostModalPress()
            }
          }}>
          <CustomText style={styles.actionText}>
            {repostCount}
          </CustomText>
        </TouchableOpacity>
      </View>


      <BottomActionModal actionTitle={`Celebrations (${likedBy?.length || 0})`} ref={bottomSheetLikeModalRef}>
        <UserListModal users={likedBy || []} navigation={navigation}/>

      </BottomActionModal>

      <BottomActionModal actionTitle={`Comments (${commentCount || 0})`} ref={bottomSheetCommentsModalRef}>
        <CommentsModal postId={postId} onClose={handleCommentAdded}/>
      </BottomActionModal>

      <BottomActionModal actionTitle={`Reposts (${repostCount || 0})`} ref={bottomSheetRepostModalRef}>
        <UserListModal users={repostsBy || []} navigation={navigation}/>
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
