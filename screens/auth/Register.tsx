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
import { useRegister } from '../../hooks';

const Register = () => {
  const navigation = useNavigation<NavigationProps<'Register'>>();
  const [passwordVisible, setPasswordVisible] = useState<boolean>(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  });
  const setSession = useSetAtom(sessionStore);
  const [error, setError] = useState<string | null>(null);
  const { mutate, isPending } = useRegister(setSession, setError);

  const onSubmit = ({ name, email, password }: UserCredentials) => {
    mutate({ name, email, password });
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
      <KeyboardAwareScrollView contentContainerStyle={[Layout.flexGrow, styles.pageOffset]}>
        {error && <ErrorBanner title={error} onDismiss={() => setError(null)} />}

        <View style={Layout.safePadding}>
          <CustomText style={styles.title}>Step up</CustomText>
          <CustomText style={styles.subtitle}>Welcome to Yooop! Enter the information to create a profile.</CustomText>

          <View style={styles.form}>
            <Controller
              control={control}
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <FormInput label="Full Name" placeholder="Name Surname" value={value} onChangeText={onChange} isError={errors.name} />
              )}
              name="name"
            />

            <Controller
              control={control}
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <FormInput label="Email" placeholder="example@email.com" value={value} onChangeText={onChange} isError={errors.email} />
              )}
              name="email"
            />

            <Controller
              control={control}
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <FormInput
                  label="Password"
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

          <Button title="Continue" loading={isPending} onPress={handleSubmit(onSubmit)} />

          <CustomText style={styles.termsInfo}>
            By tapping Continue, you agree to our Terms & Conditions.&nbsp;
            <TouchableOpacity onPress={() => navigation.navigate('Terms')}>
              <CustomText style={styles.termsLink}>Learn more</CustomText>
            </TouchableOpacity>
          </CustomText>

          <CustomText style={styles.loginInfo}>
            Already have an account?&nbsp;
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <CustomText style={styles.loginLink}>Step in</CustomText>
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
  termsInfo: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: COLORS.midGray,
    marginTop: 34,
  },
  termsLink: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 14,
    color: COLORS.lightBlue,
    textDecorationLine: 'underline',
    marginBottom: -3,
  },
  loginInfo: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 16,
    color: COLORS.black,
    marginTop: 40,
    textAlign: 'center',
  },
  loginLink: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: COLORS.lightBlue,
    textDecorationLine: 'underline',
    marginBottom: -3,
  },
  pageOffset: {
    paddingBottom: 20,
  },
});

export default Register;
