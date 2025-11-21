import { SafeAreaView } from 'react-native-safe-area-context';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { StyleSheet, View } from 'react-native';
import { Image } from 'react-native';
import { useAtomValue } from 'jotai';

import { sessionStore } from '../../store/SessionStore';
import { Button, CustomText, FormInput, FormInputMultiline, HeaderNavigation, UploadMedia } from '../../components';
import { Layout } from '../../styles';
import { COLORS, SPACES } from '../../styles/Theme';
import ScreenLoading from '../ScreenLoading';

import avatar from '../../assets/images/avatar.png';
import { useEditPost, useFetchPost } from '../../hooks';
import { RouteProp, useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import { NavigationProps, RootStackParamList } from '../../types';
import { useCallback, useEffect } from 'react';
import { mapPost } from './mappers';
import Toast from 'react-native-toast-message';
import { Validators } from '../../utils';

type EditPostRouteProp = RouteProp<RootStackParamList, 'EditPost'>;

const EditPost = () => {
  const route = useRoute<EditPostRouteProp>();
  const { postId } = route.params;
  const navigation = useNavigation<NavigationProps<'EditPost'>>();
  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    defaultValues: {
      title: '',
      mediaUrls: [],
      videoUrl: '',
      content: '',
    },
  });

  const currentUser = useAtomValue(sessionStore);

  const { data, isPending, isFetching, refetch } = useFetchPost(postId);

  const { mutate: editPost, isPending: isEditPostPending } = useEditPost();

  useEffect(() => {
    if (data) {
      const post = mapPost(data);
      setValue('title', post.title as string);
      setValue('mediaUrls', post.mediaUrls as []);
      setValue('videoUrl', post.videoUrl as string);
      setValue('content', post.content as string);
    }
  }, [data, setValue]);

  useFocusEffect(
    useCallback(() => {
      refetch();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
  );

  const onSubmit = ({ title, mediaUrls, videoUrl, content }: any) => {
    if (videoUrl) {
      const isYoutubeLink = Validators.isYoutubeLink(videoUrl);

      if (!isYoutubeLink) {
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: 'Youtube link is not valid.',
        });
        return;
      }
    }
    editPost(
      {
        postId,
        title,
        mediaUrls,
        videoUrl,
        content,
      },
      {
        onSuccess: () => {
          navigation.goBack();
          Toast.show({
            type: 'success',
            text1: 'Success',
            text2: 'You have successfully edited your post.',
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

  if (isPending || isFetching) {
    return (
      <SafeAreaView style={Layout.flex}>
        <HeaderNavigation title="Edit post" />

        <View style={Layout.flex}>
          <ScreenLoading />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
      <HeaderNavigation title="Edit post" />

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
                  uploadSubtitle="This file has to be up to 20mb in formats: JPG, JPEG, PNG, WEBP, HEIC, HEIF, MOV and MP4"
                  initMedia={value?.[0] || ''}
                  mediaType="mixed"
                  onSubmit={mediaUrl => onChange(mediaUrl ? [mediaUrl] : [])}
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
              rules={{ required: false }}
              render={({ field: { onChange, value } }) => (
                <FormInput
                  label="Video URL"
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

            <Button title="Save" loading={isEditPostPending} onPress={handleSubmit(onSubmit)} />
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

export default EditPost;
