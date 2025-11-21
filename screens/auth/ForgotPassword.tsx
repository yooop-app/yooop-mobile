import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, CustomText, ErrorBanner, FormInput, HeaderNavigation } from '../../components';
import { Layout } from '../../styles';
import { StyleSheet, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { COLORS } from '../../styles/Theme';
import { Controller, useForm } from 'react-hook-form';
import { UserCredentials } from '../../models';
import { useForgotPassword } from '../../hooks';
import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NavigationProps } from '../../types';

const ForgotPassword = () => {
  const navigation = useNavigation<NavigationProps<'ForgotPassword'>>();
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: '',
    },
  });
  const [error, setError] = useState<string | null>(null);
  const { mutate, isPending } = useForgotPassword(setError);

  const onSubmit = ({ email }: UserCredentials) => {
    mutate({ email }, { onSuccess: () => navigation.navigate('ForgotPasswordSuccess') });
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
      <HeaderNavigation title="" />

      <KeyboardAwareScrollView>
        {error && <ErrorBanner title={error} onDismiss={() => setError(null)} />}

        <View style={Layout.safePadding}>
          <CustomText style={styles.title}>Forgot Password</CustomText>
          <CustomText style={styles.subtitle}>
            Please enter the email address you’d like your password reset information to be sent to.
          </CustomText>

          <View style={styles.form}>
            <Controller
              control={control}
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <FormInput
                  label="Email"
                  autoCapitalize="none"
                  placeholder="example@email.com"
                  value={value}
                  onChangeText={onChange}
                  isError={errors.email}
                />
              )}
              name="email"
            />
          </View>

          <Button title="Submit" loading={isPending} onPress={handleSubmit(onSubmit)} />
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  title: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 24,
    color: COLORS.black,
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: COLORS.midGray,
    textAlign: 'center',
  },
  form: {
    marginTop: 40,
    marginBottom: 34,
  },
  registerInfo: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 16,
    color: COLORS.black,
    marginTop: 178,
    textAlign: 'center',
  },
  registerLink: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: COLORS.lightBlue,
    textDecorationLine: 'underline',
    marginBottom: -3,
  },
  link: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: COLORS.lightBlue,
    textDecorationLine: 'underline',
    textAlign: 'center',
    marginTop: 34,
  },
  pageOffset: {
    paddingBottom: 20,
  },
});

export default ForgotPassword;
