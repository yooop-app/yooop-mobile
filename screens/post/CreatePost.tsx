import { SafeAreaView } from 'react-native-safe-area-context';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { StyleSheet, View } from 'react-native';
import { Image } from 'react-native';
import { useAtomValue } from 'jotai';

import { useCreatePost } from '../../hooks';

import { sessionStore } from '../../store/SessionStore';
import { Button, CustomText, FormInput, FormInputMultiline, HeaderNavigation, UploadMedia } from '../../components';
import { Layout } from '../../styles';
import { COLORS, SPACES } from '../../styles/Theme';

import avatar from '../../assets/images/avatar.png';
import { useNavigation } from '@react-navigation/native';
import { NavigationProps } from '../../types';
import { Validators } from '../../utils';
import Toast from 'react-native-toast-message';

const CreatePost = () => {
  const navigation = useNavigation<NavigationProps<'CreatePost'>>();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: '',
      mediaUrls: [],
      videoUrl: '',
      content: '',
    },
  });

  const currentUser = useAtomValue(sessionStore);

  const { mutate: createPost, isPending: isCreatePostPending } = useCreatePost();

  const onSubmit = async (data: { title: string; mediaUrls: string[]; videoUrl: string; content: string }) => {
    if (data.videoUrl) {
      const isYoutubeLink = Validators.isYoutubeLink(data.videoUrl);

      if (!isYoutubeLink) {
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: 'Youtube link is not valid.',
        });
        return;
      }
    }
    createPost(
      {
        type: 'post',
        title: data.title,
        mediaUrls: data.mediaUrls,
        videoUrl: data.videoUrl,
        content: data.content,
      },
      {
        onSuccess: () => {
          navigation.goBack();
          Toast.show({
            type: 'success',
            text1: 'Success',
            text2: 'You have successfully created post.',
          });
        },
        onError: () => {
          Toast.show({
            type: 'error',
            text1: 'Error',
            text2: 'Oops! Something went wrong.',
          });
        },
      }
    );
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
      <HeaderNavigation title="Create post" />

      <View style={[Layout.row, Layout.alignCenter, Layout.safePadding]}>
        <Image source={currentUser?.avatarUrl ? { uri: currentUser?.avatarUrl } : avatar} style={styles.image} />

        <View style={SPACES['mLeft-12']}>
          <CustomText style={styles.name}>{currentUser?.name}</CustomText>
        </View>
      </View>

      <KeyboardAwareScrollView contentContainerStyle={styles.pageOffset}>
        <View style={Layout.safePadding}>
          <View style={styles.form}>
            <Controller
              control={control}
              rules={{ required: false }}
              render={({ field: { onChange, value } }) => (
                <UploadMedia
                  inputLabel="Post media (optional)"
                  uploadTitle="Upload file here"
                  uploadSubtitle="This file has to be up to 20mb in formats: png, jpg"
                  initPhoto={value?.[0] || ''}
                  onSubmit={mediaUrl => onChange([mediaUrl])}
                  useAddMediaStyle={true}
                />
              )}
              name="mediaUrls"
            />

            <Controller
              control={control}
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <FormInput label="Post title" placeholder="Write title..." value={value} onChangeText={onChange} isError={errors.title} />
              )}
              name="title"
            />

            <Controller
              control={control}
              rules={{
                required: false,
                // validate: value => {
                //   if (!value) return true;
                //   return Validators.isYoutubeLink(value);
                // },
              }}
              render={({ field: { onChange, value } }) => (
                <FormInput
                  label="Youtube video URL (optional)"
                  placeholder="https://www.youtube.com/watch?..."
                  value={value}
                  onChangeText={onChange}
                  isError={errors.videoUrl}
                />
              )}
              name="videoUrl"
            />

            <Controller
              control={control}
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <FormInputMultiline
                  label="What's on your mind?"
                  placeholder="Write post..."
                  value={value}
                  onChangeText={onChange}
                  isError={errors.content}
                />
              )}
              name="content"
            />

            <Button title="Publish" loading={isCreatePostPending} onPress={handleSubmit(onSubmit)} />
          </View>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  form: {
    marginBottom: 24,
  },
  absolute: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
  },
  btnDelete: {
    alignItems: 'center',
    marginTop: 24,
  },
  btnDeleteText: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: COLORS.red,
  },
  pageOffset: {
    paddingBottom: 20,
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
});

export default CreatePost;
