import React, { useCallback, useRef, useState } from 'react';
import { StyleSheet, View, Image, Dimensions, TouchableOpacity } from 'react-native';
import { ActionButton, BottomActionModal, CustomText, EmptyState, FormInputMultiline } from '../index';
import { Controller, useForm } from 'react-hook-form';
import { Layout } from '../../styles';
import avatar from '../../assets/images/avatar.png';
import { COLORS, SPACES } from '../../styles/Theme.ts';
import { getTimeAgo } from '../../utils';
import { FlatList } from 'react-native-gesture-handler';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useDeletePostComment } from '../../hooks/index.ts';
import { useAtomValue } from 'jotai';
import { sessionStore } from '../../store/SessionStore.ts';
import Toast from 'react-native-toast-message';
import { Comment } from '../../models';

interface CommentsModalProps {
  comments: any;
  onSend: (value: string) => void;
  refetchComments: () => void;
}

const CommentsModal = ({ comments, onSend, refetchComments }: CommentsModalProps) => {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      content: '',
    },
  });

  const currentUser = useAtomValue(sessionStore);
  const { mutate } = useDeletePostComment();
  const [selectedComment, setSelectedComment] = useState<Comment>();

  const deleteCommentBottomSheetModalRef = useRef<BottomSheetModal>(null);

  const handleDeleteCommentSheetModal = useCallback((item: any) => {
    setSelectedComment(item);
    deleteCommentBottomSheetModalRef.current?.present();
  }, []);

  const onSubmit = async ({ content }: { content: string }) => {
    onSend(content);
    reset();
  };

  const handleDeletePostComment = () => {
    const { post: postId, _id: commentId } = selectedComment as Comment;
    mutate(
      { postId, commentId },
      {
        onSuccess: () => {
          deleteCommentBottomSheetModalRef.current?.dismiss();
          refetchComments();
        },
        onError: error => {
          console.log(error);
          Toast.show({
            type: 'error',
            text1: 'Error',
            text2: 'Oops! Something went wrong.',
          });
          deleteCommentBottomSheetModalRef.current?.dismiss();
        },
      }
    );
  };

  // if (isPostCommentsPending || isPostCommentsFetching) {
  //   return (
  //     <SafeAreaView style={Layout.flex}>
  //       <View style={Layout.flex}>
  //         <ScreenLoading />
  //       </View>
  //     </SafeAreaView>
  //   );
  // }

  return (
    <View style={styles.container}>
      <FlatList
        style={styles.modalContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
        contentContainerStyle={styles.scrollContent}
        data={comments}
        ListEmptyComponent={<EmptyState title="No comments yet. Be the first to comment!" />}
        renderItem={({ item, index }: any) => (
          <>
            <TouchableOpacity
              disabled={currentUser !== null && currentUser?._id !== item.author._id}
              onLongPress={() => handleDeleteCommentSheetModal(item)}
              delayLongPress={300}
              key={item._id || index}
              style={SPACES['mBottom-24']}>
              <View style={[Layout.row, Layout.alignCenter]}>
                <Image source={item?.author?.avatarUrl ? { uri: item.author.avatarUrl } : avatar} style={styles.image} />

                <View style={SPACES['mLeft-12']}>
                  <CustomText style={styles.name}>{item?.author?.name || 'Unknown'}</CustomText>
                  <CustomText style={styles.timestamp}>{item.createdAt ? getTimeAgo(item.createdAt) : ''}</CustomText>
                </View>
              </View>

              <CustomText style={styles.comment}>{item.content}</CustomText>
            </TouchableOpacity>

            <BottomActionModal ref={deleteCommentBottomSheetModalRef}>
              <ActionButton btnDelete title="Delete" onPress={handleDeletePostComment} />
            </BottomActionModal>
          </>
        )}
      />

      <KeyboardAwareScrollView>
        <View style={styles.inputContainer}>
          <Controller
            control={control}
            rules={{ required: false }}
            render={({ field: { onChange, value } }) => (
              <FormInputMultiline
                placeholder="Add a comment ..."
                value={value}
                send
                minHeight={1}
                numberOfLines={5}
                onIconPress={handleSubmit(onSubmit)} // todo disable submit button if content is empty
                onChangeText={onChange}
                isError={errors.content}
              />
            )}
            name="content"
          />
        </View>
      </KeyboardAwareScrollView>
    </View>
  );
};

const { height: screenHeight } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  modalContent: {
    maxHeight: screenHeight * 0.6,
    borderBottomWidth: 2,
    borderColor: COLORS.lightGray,
    marginBottom: 8,
  },
  scrollContent: {
    paddingBottom: 16,
  },
  inputContainer: {
    paddingTop: 8,
    paddingBottom: 8,
  },
  image: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.lightGray,
  },
  name: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 14,
    color: COLORS.textBlack,
    marginBottom: 4,
  },
  timestamp: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 12,
    color: COLORS.midGray,
  },
  comment: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 16,
    color: COLORS.midGray,
    marginTop: 8,
  },
});

export default CommentsModal;
