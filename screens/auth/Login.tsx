import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, CustomText, ErrorBanner, FormInput } from '../../components';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { Layout } from '../../styles';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../../styles/Theme';
import { useNavigation } from '@react-navigation/native';
import { NavigationProps } from '../../types/navigationTypes';
import { Controller, useForm } from 'react-hook-form';
import { useState } from 'react';
import { UserCredentials } from '../../models';
import { useSetAtom } from 'jotai';
import { sessionStore } from '../../store';
import { useLogin } from '../../hooks';

const Login = () => {
  const navigation = useNavigation<NavigationProps<'Login'>>();
  const [passwordVisible, setPasswordVisible] = useState<boolean>(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
  });
  const setSession = useSetAtom(sessionStore);
  const [error, setError] = useState<string | null>(null);
  const { mutate, isPending } = useLogin(setSession, setError);

  const onSubmit = ({ email, password }: UserCredentials) => {
    mutate({ email, password });
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
      <KeyboardAwareScrollView contentContainerStyle={[Layout.flexGrow, styles.pageOffset]}>
        {error && <ErrorBanner title={error} onDismiss={() => setError(null)} />}

        <View style={Layout.safePadding}>
          <CustomText style={styles.title}>Step in</CustomText>
          <CustomText style={styles.subtitle}>Please enter your credentials to step in.</CustomText>

          <View style={styles.form}>
            <Controller
              control={control}
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <FormInput
                  label="Email address"
                  autoCapitalize="none"
                  placeholder="example@email.com"
                  value={value}
                  onChangeText={onChange}
                  isError={errors.email}
                />
              )}
              name="email"
            />

            <Controller
              control={control}
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <FormInput
                  label="Password"
                  autoCapitalize="none"
                  placeholder=""
                  secureTextEntry={!passwordVisible}
                  value={value}
                  onChangeText={onChange}
                  icon={!passwordVisible ? 'Eye' : 'EyeOn'}
                  onIconPress={() => setPasswordVisible(!passwordVisible)}
                  isError={errors.password}
                />
              )}
              name="password"
            />
          </View>

          <Button title="Step in" loading={isPending} onPress={handleSubmit(onSubmit)} />

          <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
            <CustomText style={styles.link}>Forgot password?</CustomText>
          </TouchableOpacity>

          <CustomText style={styles.registerInfo}>
            Don't have an account?&nbsp;
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <CustomText style={styles.registerLink}>Step up</CustomText>
            </TouchableOpacity>
          </CustomText>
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

export default Login;
