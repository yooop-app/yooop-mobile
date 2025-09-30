import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ActionButton,
  AutocompleteLocation,
  BottomActionModal,
  Button,
  CustomText,
  FormInput,
  FormInputMultiline,
  HeaderNavigation,
  UploadPhoto,
} from '../../components';
import { Layout } from '../../styles';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { COLORS } from '../../styles/Theme';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useEditProfile, useFetchUserDetails } from '../../hooks';
import { mapUserProfile } from './mappers';
import ScreenLoading from '../ScreenLoading';
import FormDropdown from '../../components/FormDropdown.tsx';
import { Mock } from '../../mock.ts';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useAtomValue } from 'jotai';
import { sessionStore } from '../../store/SessionStore.ts';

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

  const userSession = useAtomValue(sessionStore);
  const {
    data: userDetails,
    isPending: isUserDetailsPending,
    isFetching: isUserDetailsFetching,
  } = useFetchUserDetails(userSession?._id as string);
  const { mutate: editProfile, isPending: isEditProfilePending } = useEditProfile();
  const [avatarUrl, setAvatarUrl] = useState<string>('');
  const bottomSheetLocationModalRef = useRef<BottomSheetModal>(null);

  const onSubmit = async (data: { name: string; industryRole: any; industry: any; bio: string; locationName: string }) => {
    editProfile(
      {
        name: data.name,
        industryRole: data.industryRole.value,
        industry: data.industry.value,
        bio: data.bio,
        locationName: data.locationName,
        avatarUrl,
      },
      {
        onSuccess: () => {},
      }
    );
  };

  const handlePresentLocationModal = useCallback(() => {
    bottomSheetLocationModalRef.current?.present();
  }, []);

  const handleDismissLocationModal = useCallback(() => {
    bottomSheetLocationModalRef.current?.dismiss();
  }, []);

  const handleSelectLocation = useCallback((_: any) => {
    bottomSheetLocationModalRef.current?.dismiss();
  }, []);

  useEffect(() => {
    if (userDetails) {
      const user = mapUserProfile(userDetails);
      setAvatarUrl(user?.avatarUrl);
      setValue('name', user?.name as string);
      setValue('email', user?.email as string);
      setValue('industryRole', user?.industryRole as string);
      setValue('industry', user?.industry as string);
      setValue('locationName', user?.locationName as string);
      setValue('bio', user?.bio as string);
    }
  }, [userDetails, setValue]);

  if (isUserDetailsPending || isUserDetailsFetching) {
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
    <>
      <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
        <HeaderNavigation title="Edit Profile" />

        <KeyboardAwareScrollView contentContainerStyle={styles.pageOffset}>
          <View style={Layout.safePadding}>
            <View style={styles.form}>
              <UploadPhoto initPhoto={avatarUrl} onSubmit={setAvatarUrl} />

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
                  <>
                    <FormInput
                      editable={false}
                      label="Location"
                      placeholder=""
                      value={value}
                      onChangeText={onChange}
                      onPressIn={handlePresentLocationModal}
                      isError={errors.locationName}
                    />

                    <BottomActionModal index={1} snapPoints={['80%']} ref={bottomSheetLocationModalRef} actionTitle={'Choose location'}>
                      <AutocompleteLocation onAdd={(location: string) => handleSelectLocation(onChange(location))} />
                      <ActionButton type="outline" title="Cancel" onPress={handleDismissLocationModal} />
                    </BottomActionModal>
                  </>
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

            <Button title="Save" loading={isEditProfilePending} onPress={handleSubmit(onSubmit)} />

            <TouchableOpacity style={styles.btnDelete} onPress={() => ''}>
              <CustomText style={styles.btnDeleteText}>Delete Account</CustomText>
            </TouchableOpacity>
          </View>
        </KeyboardAwareScrollView>
      </SafeAreaView>
    </>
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
