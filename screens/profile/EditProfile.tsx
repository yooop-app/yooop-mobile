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
  MultiselectDropdown,
  UploadPhoto,
} from '../../components';
import { Layout } from '../../styles';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { COLORS } from '../../styles/Theme';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useDeleteAccount, useEditProfile, useFetchUserDetails, useLogout } from '../../hooks';
import { mapUserProfile } from './mappers';
import ScreenLoading from '../ScreenLoading';
import FormDropdown from '../../components/FormDropdown.tsx';
import { Mock } from '../../mock.ts';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useAtomValue, useSetAtom } from 'jotai';
import { sessionStore } from '../../store/SessionStore.ts';
import Toast from 'react-native-toast-message';
import { useFocusEffect } from '@react-navigation/native';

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
      companyName: '',
      industryRoles: '',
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
    refetch,
  } = useFetchUserDetails(userSession?._id as string);
  const { mutate: editProfile, isPending: isEditProfilePending } = useEditProfile();
  const { mutate: deleteAccount } = useDeleteAccount();
  const setSession = useSetAtom(sessionStore);
  const logout = useLogout(setSession);
  const [avatarUrl, setAvatarUrl] = useState<string>('');
  const bottomSheetLocationModalRef = useRef<BottomSheetModal>(null);
  const bottomSheetAccountDeleteModalRef = useRef<BottomSheetModal>(null);
  const bottomSheetConfirmAccountDeleteModalRef = useRef<BottomSheetModal>(null);

  const onSubmit = async (data: {
    name: string;
    companyName: string;
    industryRoles: any;
    industry: any;
    bio: string;
    locationName: string;
  }) => {
    editProfile(
      {
        name: data.name,
        companyName: data.companyName,
        industryRoles: data.industryRoles,
        industry: data.industry.value,
        bio: data.bio,
        locationName: data.locationName,
        avatarUrl,
      },
      {
        onSuccess: () => {
          Toast.show({
            type: 'success',
            text1: 'Success',
            text2: 'You have successfully edited your profile.',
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

  const handleDeleteAccount = () => {
    deleteAccount();
    logout();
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

  const handlePresentAccountDeleteModal = useCallback(() => {
    bottomSheetAccountDeleteModalRef.current?.present();
  }, []);

  const handleDismissAccountDeleteModal = useCallback(() => {
    bottomSheetAccountDeleteModalRef.current?.dismiss();
  }, []);

  const handlePresentConfirmAccountDeleteModal = useCallback(() => {
    bottomSheetConfirmAccountDeleteModalRef.current?.present();
    bottomSheetAccountDeleteModalRef.current?.dismiss();
  }, []);

  const handleDismissConfirmAccountDeleteModal = useCallback(() => {
    bottomSheetConfirmAccountDeleteModalRef.current?.dismiss();
  }, []);

  useEffect(() => {
    if (userDetails) {
      const user = mapUserProfile(userDetails);
      setAvatarUrl(user?.avatarUrl);
      setValue('name', user?.name as string);
      setValue('email', user?.email as string);
      setValue('companyName', user?.companyName as string);
      setValue('industryRoles', user?.industryRoles as string);
      setValue('industry', user?.industry as string);
      setValue('locationName', user?.locationName as string);
      setValue('bio', user?.bio as string);
    }
  }, [userDetails, setValue]);

  useFocusEffect(
    useCallback(() => {
      refetch();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
  );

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
                  <FormInput label="Full name" placeholder="" value={value} onChangeText={onChange} isError={errors.name} />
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
                    label="Email address"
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
                  <FormInput
                    label="Company name (optional)"
                    placeholder=""
                    value={value}
                    onChangeText={onChange}
                    isError={errors.companyName}
                  />
                )}
                name="companyName"
              />

              <Controller
                control={control}
                rules={{ required: false }}
                render={({ field: { onChange, value } }) => (
                  <FormDropdown
                    label="Industry (optional)"
                    data={Mock.industryTypes}
                    labelField="label"
                    valueField="value"
                    value={value}
                    search
                    searchPlaceholder="Search..."
                    placeholder=""
                    onChange={onChange}
                    isError={errors.industry}
                  />
                )}
                name="industry"
              />

              {/* <Controller
                control={control}
                rules={{ required: false }}
                render={({ field: { onChange, value } }) => (
                  <FormDropdown
                    label="Role (optional)"
                    data={Mock.industryRoles}
                    labelField="label"
                    valueField="value"
                    value={value}
                    search
                    searchPlaceholder="Search..."
                    placeholder=""
                    onChange={onChange}
                    isError={errors.industryRole}
                  />
                )}
                name="industryRole"
              /> */}

              <Controller
                control={control}
                rules={{ required: false }}
                render={({ field: { onChange, value } }) => {
                  const handleSelectChange = (selectedValues: any[]) => {
                    if (selectedValues.length > 2) {
                      Toast.show({
                        type: 'info',
                        text1: 'You can select up to 2 roles only.',
                      });
                      return;
                    }
                    onChange(selectedValues);
                  };

                  return (
                    <MultiselectDropdown
                      label="Industry roles (optional)"
                      data={Mock.industryRoles}
                      placeholder="Select roles"
                      search
                      searchPlaceholder="Search..."
                      labelField="label"
                      valueField="value"
                      value={value}
                      onChange={handleSelectChange}
                      isError={errors.industryRoles}
                    />
                  );
                }}
                name="industryRoles"
              />

              <Controller
                control={control}
                rules={{ required: false }}
                render={({ field: { onChange, value } }) => (
                  <>
                    <FormInput
                      editable={false}
                      label="Location (optional)"
                      placeholder=""
                      value={value}
                      onPress={handlePresentLocationModal}
                      pointerEvents="none"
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
                    label="About/Description (optional)"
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

            <TouchableOpacity style={styles.btnDelete} onPress={handlePresentAccountDeleteModal}>
              <CustomText style={styles.btnDeleteText}>Delete Account</CustomText>
            </TouchableOpacity>
          </View>
        </KeyboardAwareScrollView>
      </SafeAreaView>

      <BottomActionModal
        ref={bottomSheetAccountDeleteModalRef}
        actionTitle="Account Deletion"
        actionSubtitle="Are you sure you want to delete account?">
        <ActionButton title="Yes" onPress={handlePresentConfirmAccountDeleteModal} />
        <ActionButton type="outline" title="Cancel" onPress={handleDismissAccountDeleteModal} />
      </BottomActionModal>

      <BottomActionModal
        ref={bottomSheetConfirmAccountDeleteModalRef}
        actionTitle="WARNING"
        actionSubtitle="This action cannot be undone. You will be logged out and all your data will be permanently deleted.">
        <ActionButton btnDelete title="Delete" onPress={handleDeleteAccount} />
        <ActionButton type="outline" title="Cancel" onPress={handleDismissConfirmAccountDeleteModal} />
      </BottomActionModal>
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
