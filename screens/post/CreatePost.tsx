import { SafeAreaView } from 'react-native-safe-area-context';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { StyleSheet, View } from 'react-native';
import { Image } from 'react-native';
import { useAtomValue } from 'jotai';

import { useAddPost } from '../../hooks/post';

import { sessionStore } from '../../store/SessionStore';
import { Button, CustomText, FormInput, FormInputMultiline, HeaderNavigation, UploadMedia } from '../../components';
import { Layout } from '../../styles';
import { COLORS, SPACES } from '../../styles/Theme';
import ScreenLoading from '../ScreenLoading';

import avatar from '../../assets/images/avatar.png';
import { useNavigation } from '@react-navigation/native';
import { NavigationProps } from '../../types';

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

  const { mutate: addPost, isPending: isAddPostPending } = useAddPost();

  const onSubmit = async (data: { title: string; mediaUrls: string[]; videoUrl: string; content: string }) => {
    addPost(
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
        },
      }
    );
  };

  if (isAddPostPending) {
    return (
      <SafeAreaView style={Layout.flex}>
        <HeaderNavigation title="Create Post" />

        <View style={Layout.flex}>
          <ScreenLoading />
        </View>
      </SafeAreaView>
    );
  }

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
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <FormInput label="Add Title" placeholder="Write title..." value={value} onChangeText={onChange} isError={errors.title} />
              )}
              name="title"
            />

            <Controller
              control={control}
              rules={{ required: false }}
              render={({ field: { onChange, value } }) => (
                <UploadMedia initPhoto={value?.[0] || ''} onSubmit={mediaUrl => onChange([mediaUrl])} useAddMediaStyle={true} />
              )}
              name="mediaUrls"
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

            <Button title="Publish" loading={isAddPostPending} onPress={handleSubmit(onSubmit)} />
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
