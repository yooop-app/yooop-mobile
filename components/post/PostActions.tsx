import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Layout } from '../../styles';
import like from '../../assets/images/like.png';
import likeActive from '../../assets/images/like_active.png';
import comment from '../../assets/images/comment.png';
import repost from '../../assets/images/repost.png';
import CustomText from '../CustomText';
import { COLORS, SPACES } from '../../styles/Theme';
import { useLikePost } from '../../hooks/post';
import { useEffect, useState, useRef, useCallback } from 'react';
import { User } from '../../models';
import { useAtom } from "jotai/index";
import { sessionStore } from "../../store";
import { UserListModal, BottomActionModal } from "../modals";
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useNavigation } from '@react-navigation/native';
import { NavigationProps } from '../../types';

interface PostActionsProps {
  postId: string;
  likes?: number;
  comments?: number;
  shares?: number;
  likedBy?: User[];
}

const PostActions = ({ postId, likes = 0, comments = 0, shares = 0, likedBy = [] }: PostActionsProps) => {
  const [currentUser] = useAtom(sessionStore);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);
  const { mutate: likePost } = useLikePost();
  const navigation = useNavigation<NavigationProps<'PublicProfile'>>();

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
      },
      onError: (error: any) => {
        console.error('Error attending event:', error);
      }
    });
  };

  const handlePresentModalPress = useCallback(() => {
    bottomSheetModalRef.current?.present();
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
              handlePresentModalPress()
            }
          }}>
          <CustomText style={styles.actionText}>
            {likeCount}
          </CustomText>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.action} onPress={() => ''}>
        <Image source={comment} style={Layout.icon24}/>
        <CustomText style={styles.actionText}>{comments}</CustomText>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.action, SPACES['mRight-0']]} onPress={() => ''}>
        <Image source={repost} style={Layout.icon24}/>
        <CustomText style={styles.actionText}>{shares}</CustomText>
      </TouchableOpacity>

      <BottomActionModal actionTitle={`Celebrations (${likedBy?.length || 0})`} ref={bottomSheetModalRef}>
        <UserListModal users={likedBy || []} navigation={navigation} />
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
