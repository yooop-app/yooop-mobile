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
import FormDropdown from "../../components/FormDropdown.tsx";
import { Mock } from "../../mock.ts";

const EditProfile = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    defaultValues: {
      email: '',
      name: '',
      industryRole: '',
      industry: '',
      locationName: '',
      bio: '',
    },
  });

  const { data: profile, isPending: isProfilePending, isFetching: isProfileFetching } = useFetchProfile();
  const { mutate: editProfile, isPending: isEditProfilePending } = useEditProfile();
  const [avatarUrl, setAvatarUrl] = useState<string>('');

  const onSubmit = async (data: {
    name: string,
    industryRole: any,
    industry: any,
    bio: string,
    locationName: string
  }) => {
    editProfile(
      {
        name: data.name,
        industryRole: data.industryRole.value,
        industry: data.industry.value,
        bio: data.bio,
        locationName: data.locationName,
        avatarUrl
      },
      {
        onSuccess: () => {
        },
      }
    );
  };

  useEffect(() => {
    if (profile) {
      const user = mapUserProfile(profile);
      setAvatarUrl(user.avatarUrl);
      setValue('name', user.name as string);
      setValue('email', user.email as string);
      setValue('industryRole', user.industryRole as string);
      setValue('industry', user.industry as string);
      setValue('locationName', user.locationName as string);
      setValue('bio', user.bio as string);
    }
  }, [profile, setValue]);

  if (isProfilePending || isProfileFetching) {
    return (
      <SafeAreaView style={Layout.flex}>
        <HeaderNavigation title="Edit Profile"/>

        <View style={Layout.flex}>
          <ScreenLoading/>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
      <HeaderNavigation title="Edit Profile"/>

      <KeyboardAwareScrollView contentContainerStyle={styles.pageOffset}>
        <View style={Layout.safePadding}>
          <View style={styles.form}>
            <UploadPhoto initPhoto={avatarUrl} onSubmit={setAvatarUrl}/>

            <Controller
              control={control}
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <FormInput label="Full name*" placeholder="" value={value} onChangeText={onChange}
                           isError={errors.name}/>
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
                <FormDropdown
                  label="Industry"
                  data={Mock.industryTypes}
                  labelField="label"
                  valueField="value"
                  value={value}
                  placeholder=""
                  onChange={onChange}
                  isError={errors.industry}
                />
              )}
              name="industry"
            />

            <Controller
              control={control}
              rules={{ required: false }}
              render={({ field: { onChange, value } }) => (
                <FormDropdown
                  label="Role"
                  data={Mock.industryRoles}
                  labelField="label"
                  valueField="value"
                  value={value}
                  placeholder=""
                  onChange={onChange}
                  isError={errors.industryRole}
                />
              )}
              name="industryRole"
            />

            <Controller
              control={control}
              rules={{ required: false }}
              render={({ field: { onChange, value } }) => (
                <FormInput label="Location" placeholder="" value={value} onChangeText={onChange}
                           isError={errors.locationName}/>
              )}
              name="locationName"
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

          <Button title="Save" loading={isEditProfilePending} onPress={handleSubmit(onSubmit)}/>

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

export default EditProfile;
