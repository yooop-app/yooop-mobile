import React, { JSX, useState } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { Layout } from '../../styles';
import { COLORS, SPACES } from '../../styles/Theme';
import { Button, CustomText, ErrorBanner, FormInput, HeaderNavigation } from '../../components';
import { useChangePassword } from '../../hooks';
import { ChangePasswordCredentials } from '../../models';
import Toast from 'react-native-toast-message';

const ChangePassword = (): JSX.Element => {
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      oldPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });
  const [oldPasswordVisible, setOldPasswordVisible] = useState<boolean>(false);
  const [newPasswordVisible, setNewPasswordVisible] = useState<boolean>(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const { mutate, isPending } = useChangePassword(setError);

  const lowercaseRegex = /[a-z]/;
  const uppercaseRegex = /[A-Z]/;
  const numberRegex = /\d/;
  const specialCharRegex = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?~`]/;
  const lengthRegex = /.{8,}/;

  const validateNewPassword = (value: string) => {
    return (
      lowercaseRegex.test(value) &&
      uppercaseRegex.test(value) &&
      numberRegex.test(value) &&
      specialCharRegex.test(value) &&
      lengthRegex.test(value)
    );
  };

  const hasLowercase = lowercaseRegex.test(watch('newPassword'));
  const hasUppercase = uppercaseRegex.test(watch('newPassword'));
  const hasNumber = numberRegex.test(watch('newPassword'));
  const hasSpecialChar = specialCharRegex.test(watch('newPassword'));
  const hasEightChars = lengthRegex.test(watch('newPassword'));

  const onSubmit = ({ oldPassword, newPassword }: ChangePasswordCredentials) => {
    mutate(
      { oldPassword, newPassword },
      {
        onSuccess: () => {
          reset();
          Toast.show({
            type: 'success',
            text1: 'Success',
            text2: 'You have successfully changed your password.',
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
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <HeaderNavigation title="Change Password" />

      <KeyboardAwareScrollView contentContainerStyle={Layout.flexGrow}>
        {error && <ErrorBanner title={error} onDismiss={() => setError(null)} />}

        <View style={[Layout.flex, Layout.safePadding]}>
          <View style={[Layout.flex, Layout.justifyBetween]}>
            <View>
              <Controller
                control={control}
                rules={{ required: true }}
                render={({ field: { onChange, value } }) => (
                  <FormInput
                    label="Current Password"
                    placeholder="Enter your current password"
                    secureTextEntry={!oldPasswordVisible}
                    value={value}
                    onChangeText={onChange}
                    icon={!oldPasswordVisible ? 'Eye' : 'EyeOn'}
                    onIconPress={() => setOldPasswordVisible(!oldPasswordVisible)}
                    isError={errors.oldPassword}
                  />
                )}
                name="oldPassword"
              />

              <Controller
                control={control}
                rules={{ required: true, validate: value => validateNewPassword(value) }}
                render={({ field: { onChange, value } }) => (
                  <FormInput
                    label="New Password"
                    placeholder="Enter your new password"
                    secureTextEntry={!newPasswordVisible}
                    value={value}
                    onChangeText={onChange}
                    icon={!newPasswordVisible ? 'Eye' : 'EyeOn'}
                    onIconPress={() => setNewPasswordVisible(!newPasswordVisible)}
                    isError={errors.newPassword}
                  />
                )}
                name="newPassword"
              />

              <View style={SPACES['mBottom-12']}>
                <CustomText style={[styles.validationText, hasLowercase && styles.validationTextOn]}>
                  At least one lowercase letter
                </CustomText>
                <CustomText style={[styles.validationText, hasUppercase && styles.validationTextOn]}>
                  At least one uppercase letter
                </CustomText>
                <CustomText style={[styles.validationText, hasNumber && styles.validationTextOn]}>At least one number</CustomText>
                <CustomText style={[styles.validationText, hasSpecialChar && styles.validationTextOn]}>
                  At least one special character
                </CustomText>
                <CustomText style={[styles.validationText, hasEightChars && styles.validationTextOn]}>Minimum 8 characters</CustomText>
              </View>

              <Controller
                control={control}
                rules={{ required: true, validate: value => value === watch('newPassword') }}
                render={({ field: { onChange, value } }) => (
                  <FormInput
                    label="Confirm Password"
                    placeholder="Confirm you new password"
                    secureTextEntry={!confirmPasswordVisible}
                    value={value}
                    onChangeText={onChange}
                    icon={!confirmPasswordVisible ? 'Eye' : 'EyeOn'}
                    onIconPress={() => setConfirmPasswordVisible(!confirmPasswordVisible)}
                    isError={errors.confirmPassword}
                  />
                )}
                name="confirmPassword"
              />
            </View>

            <Button title="Save" loading={isPending} onPress={handleSubmit(onSubmit)} />
          </View>
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  validationText: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: COLORS.midGray,
    marginBottom: 4,
  },
  validationTextOn: {
    color: COLORS.pink,
  },
});

export default ChangePassword;
