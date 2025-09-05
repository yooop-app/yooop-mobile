import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, CustomText, FormInput, FormInputMultiline, HeaderNavigation, UploadPhoto } from '../../components';
import { Layout } from '../../styles';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { COLORS } from '../../styles/Theme';
import ScreenLoading from '../ScreenLoading';
import { useAddExperience } from '../../hooks/profile';
import CheckBox from '../../components/CheckBox';

const AddExperience = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm({
    defaultValues: {
      title: '',
      companyName: '',
      locationName: '',
      currentWorkplace: false,
      startDate: '2020-01-01',
      endDate: '2022-01-01',
    },
  });

  const { mutate: addExperience, isPending: isAddExperiencePending } = useAddExperience();

  const onSubmit = async (data: {
    title: string;
    companyName: string;
    locationName: string;
    currentWorkplace: boolean;
    startDate: string;
    endDate: string;
  }) => {
    console.log(data);
    addExperience(
      {
        title: data.title,
        companyName: data.companyName,
        locationName: data.locationName,
        currentWorkplace: data.currentWorkplace,
        startDate: data.startDate,
        endDate: data.endDate,
      },
      {
        onSuccess: () => {
          reset();
        },
      }
    );
  };

  if (isAddExperiencePending) {
    return (
      <SafeAreaView style={Layout.flex}>
        <HeaderNavigation title="New Experience" />

        <View style={Layout.flex}>
          <ScreenLoading />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
      <HeaderNavigation title="New Experience" />

      <KeyboardAwareScrollView contentContainerStyle={styles.pageOffset}>
        <View style={Layout.safePadding}>
          <View style={styles.form}>
            <Controller
              control={control}
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <FormInput label="Title*" placeholder="Ex: Sales manager" value={value} onChangeText={onChange} isError={errors.title} />
              )}
              name="title"
            />

            <Controller
              control={control}
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <FormInput
                  label="Company name*"
                  placeholder="Ex: Microsoft"
                  value={value}
                  onChangeText={onChange}
                  isError={errors.companyName}
                />
              )}
              name="companyName"
            />

            <Controller
              control={control}
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <FormInput
                  label="Location*"
                  placeholder="Ex: London, United Kingdom"
                  value={value}
                  onChangeText={onChange}
                  isError={errors.locationName}
                />
              )}
              name="locationName"
            />

            <Controller
              control={control}
              rules={{ required: false }}
              render={({ field: { onChange, value } }) => (
                <CheckBox label="I currently work here" selected={value} onPress={() => onChange(!value)} />
              )}
              name="currentWorkplace"
            />
          </View>

          <Button title="Add Experience" loading={isAddExperiencePending} onPress={handleSubmit(onSubmit)} />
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

export default AddExperience;
