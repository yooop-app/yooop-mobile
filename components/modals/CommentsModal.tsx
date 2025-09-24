import React from 'react';
import { StyleSheet, ScrollView, View, Image, Dimensions } from 'react-native';
import { CustomText, FormInput, EmptyState } from '../index';
import { Controller, useForm } from "react-hook-form";
import { useAddComment, useFetchPost } from "../../hooks";
import { SafeAreaView } from "react-native-safe-area-context";
import { Layout } from "../../styles";
import ScreenLoading from "../../screens/ScreenLoading.tsx";
import avatar from "../../assets/images/avatar.png";
import { COLORS, SPACES } from "../../styles/Theme.ts";
import { getTimeAgo } from "../../utils";

interface CommentsModalProps {
  postId: string;
  onClose?: () => void;
}

const CommentsModal = ({ postId, onClose }: CommentsModalProps) => {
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

  const { data: postData, isLoading: isPostLoading } = useFetchPost(postId);
  const comments = postData?.results?.comments || [];
  const { mutate: addComment, isPending: isAddCommentPending } = useAddComment();

  interface formProps {
    content: string;
  }

  const onSubmit = async ({ content }: formProps) => {
    addComment(
      { postId, content },
      {
        onSuccess: () => {
          reset();
          onClose?.();
        }
      }
    );
  };

  if (isAddCommentPending || isPostLoading) {
    return (
      <SafeAreaView style={Layout.flex}>
        <View style={Layout.flex}>
          <ScreenLoading/>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.modalContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
        contentContainerStyle={styles.scrollContent}
      >
        {comments.length > 0 ? (
          comments.map((comment, index: number) => (
            <View key={comment._id || index} style={SPACES['mBottom-24']}>
              <View style={[Layout.row, Layout.alignCenter]}>
                <Image
                  source={comment.author.avatarUrl ? { uri: comment.author.avatarUrl } : avatar}
                  style={styles.image}
                />

                <View style={SPACES['mLeft-12']}>
                  <CustomText style={styles.name}>
                    {comment.author.name || ''}
                  </CustomText>
                  <CustomText style={styles.timestamp}>
                    {comment.createdAt ? getTimeAgo(comment.createdAt) : ''}
                  </CustomText>
                </View>
              </View>

              <CustomText style={styles.comment}>{comment.content}</CustomText>
            </View>
          ))
        ) : (
          <EmptyState title="No comments yet. Be the first to comment!" />
        )}
      </ScrollView>

      <View style={styles.inputContainer}>
        <Controller
          control={control}
          rules={{ required: false }}
          render={({ field: { onChange, value } }) => (
            <FormInput placeholder="Add a comment ..."
                       value={value}
                       icon={'Send'}  
                       onIconPress={handleSubmit(onSubmit)} // todo disable submit button if content is empty
                       onChangeText={onChange}
                       isError={errors.content}/>
          )}
          name="content"
        />
      </View>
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
    marginTop: 8
  },
});

export default CommentsModal;
