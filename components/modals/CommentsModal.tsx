import React from 'react';
import { StyleSheet, View, Image, Dimensions } from 'react-native';
import { CustomText, FormInput, EmptyState } from '../index';
import { Controller, useForm } from 'react-hook-form';
import { Layout } from '../../styles';
import avatar from '../../assets/images/avatar.png';
import { COLORS, SPACES } from '../../styles/Theme.ts';
import { getTimeAgo } from '../../utils';
import { FlatList } from 'react-native-gesture-handler';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';

interface CommentsModalProps {
  comments: any;
  onSend: (value: string) => void;
}

const CommentsModal = ({ comments, onSend }: CommentsModalProps) => {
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

  const onSubmit = async ({ content }: { content: string }) => {
    onSend(content);
    reset();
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
          <View key={item._id || index} style={SPACES['mBottom-24']}>
            <View style={[Layout.row, Layout.alignCenter]}>
              <Image source={item.author.avatarUrl ? { uri: item.author.avatarUrl } : avatar} style={styles.image} />

              <View style={SPACES['mLeft-12']}>
                <CustomText style={styles.name}>{item.author.name || ''}</CustomText>
                <CustomText style={styles.timestamp}>{item.createdAt ? getTimeAgo(item.createdAt) : ''}</CustomText>
              </View>
            </View>

            <CustomText style={styles.comment}>{item.content}</CustomText>
          </View>
        )}
      />

      <KeyboardAwareScrollView>
        <View style={styles.inputContainer}>
          <Controller
            control={control}
            rules={{ required: false }}
            render={({ field: { onChange, value } }) => (
              <FormInput
                placeholder="Add a comment ..."
                value={value}
                icon={'Send'}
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
