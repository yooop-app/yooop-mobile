import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, CustomText, FormInput, FormInputMultiline, HeaderNavigation, UploadPhoto } from '../../components';
import { Layout } from '../../styles';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { COLORS } from '../../styles/Theme';
import { useEffect, useState } from 'react';
import { useEditProfile, useFetchProfile } from '../../hooks';
import { mapUserProfile } from './mappers';
import ScreenLoading from '../ScreenLoading';
import { User } from '../../models';

const EditExperience = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      role: '',
      companyName: '',
      industry: '',
      location: '',
      bio: '',
    },
  });

  const { data: profile, isPending: isProfilePending, isFetching: isProfileFetching } = useFetchProfile();
  const { mutate: editProfile, isPending: isEditProfilePending } = useEditProfile();
  const [photo, setPhoto] = useState<string>('');

  const onSubmit = async ({ name, bio, avatarUrl, locationName }: User) => {
    editProfile(
      { name, bio, avatarUrl, locationName },
      {
        onSuccess: () => {
          reset();
        },
      }
    );
  };

  useEffect(() => {
    if (profile) {
      const user = mapUserProfile(profile);
      setPhoto(user.avatarUrl);
      setValue('name', user.name as string);
      setValue('email', user.email as string);
      setValue('role', user.industryRole as string);
      setValue('industry', user.industry as string);
      setValue('location', user.locationName as string);
      setValue('bio', user.bio as string);
    }
  }, [profile, setValue]);

  if (isProfilePending || isProfileFetching) {
    return (
      <SafeAreaView style={Layout.flex}>
        <HeaderNavigation title="Edit Profile" />

        <View style={Layout.flex}>
          <ScreenLoading />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
      <HeaderNavigation title="Edit Profile" />

      <KeyboardAwareScrollView contentContainerStyle={styles.pageOffset}>
        <View style={Layout.safePadding}>
          <View style={styles.form}>
            <UploadPhoto initPhoto={photo} />

            <Controller
              control={control}
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <FormInput label="Full name*" placeholder="" value={value} onChangeText={onChange} isError={errors.name} />
              )}
              name="name"
            />

            <Controller
              control={control}
              disabled
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <FormInput
                  disabled
                  editable={false}
                  label="Email address*"
                  placeholder=""
                  value={value}
                  onChangeText={onChange}
                  isError={errors.email}
                />
              )}
              name="email"
            />

            <Controller
              control={control}
              rules={{ required: false }}
              render={({ field: { onChange, value } }) => (
                <FormInput label="Role" placeholder="" value={value} onChangeText={onChange} isError={errors.role} />
              )}
              name="role"
            />

            <Controller
              control={control}
              rules={{ required: false }}
              render={({ field: { onChange, value } }) => (
                <FormInput label="Company name" placeholder="" value={value} onChangeText={onChange} isError={errors.companyName} />
              )}
              name="companyName"
            />

            <Controller
              control={control}
              rules={{ required: false }}
              render={({ field: { onChange, value } }) => (
                <FormInput label="Location" placeholder="" value={value} onChangeText={onChange} isError={errors.location} />
              )}
              name="location"
            />

            <Controller
              control={control}
              rules={{ required: false }}
              render={({ field: { onChange, value } }) => (
                <FormInputMultiline
                  label="About/Description"
                  numberOfLines={10}
                  placeholder=""
                  value={value}
                  onChangeText={onChange}
                  isError={errors.bio}
                />
              )}
              name="bio"
            />
          </View>

          <Button title="Save" loading={isEditProfilePending} onPress={handleSubmit(onSubmit)} />

          <TouchableOpacity style={styles.btnDelete} onPress={() => ''}>
            <CustomText style={styles.btnDeleteText}>Delete Account</CustomText>
          </TouchableOpacity>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  form: {
    marginBottom: 24,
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
});

export default EditExperience;
