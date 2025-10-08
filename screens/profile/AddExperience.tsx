import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { StyleSheet, View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { useNavigation } from '@react-navigation/native';

import { useAddExperience } from '../../hooks/profile';

import { Button, FormInput, HeaderNavigation } from '../../components';
import CheckBox from '../../components/CheckBox';
import FormDropdown from '../../components/FormDropdown';

import ScreenLoading from '../ScreenLoading';
import { Layout } from '../../styles';
import { COLORS, SPACES } from '../../styles/Theme';
import { MONTHS, YEARS } from '../../utils/enums';

const AddExperience = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm({
    defaultValues: {
      title: '',
      companyName: '',
      locationName: '',
      currentWorkplace: false,
      startMonth: '',
      endMonth: '',
      startYear: '',
      endYear: '',
    },
  });
  const navigation = useNavigation();
  const { mutate: addExperience, isPending: isAddExperiencePending } = useAddExperience();

  const onSubmit = async (data: {
    title: string;
    companyName: string;
    locationName: string;
    currentWorkplace: boolean;
    startMonth: any;
    endMonth: any;
    startYear: any;
    endYear: any;
  }) => {
    const startDate = `${data.startYear.value}-${data.startMonth.value}-01`;
    const endDate = `${data.endYear.value}-${data.endMonth.value}-01`;

    addExperience(
      {
        title: data.title,
        companyName: data.companyName,
        locationName: data.locationName,
        currentWorkplace: data.currentWorkplace,
        startDate: startDate,
        endDate: endDate,
      },
      {
        onSuccess: () => {
          reset();
          navigation.goBack();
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
                <FormInput label="Title" placeholder="Ex: Sales manager" value={value} onChangeText={onChange} isError={errors.title} />
              )}
              name="title"
            />

            <Controller
              control={control}
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <FormInput
                  label="Company name"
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
                  label="Location"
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

            <View style={[styles.monthContainer, SPACES['mTop-16']]}>
              <View style={[styles.dropdownWrapper, styles.firstDropdown]}>
                <Controller
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { onChange, value } }) => (
                    <FormDropdown
                      label="Start month"
                      data={MONTHS}
                      labelField="label"
                      valueField="value"
                      value={value}
                      search
                      searchPlaceholder='Search...'
                      placeholder="Select month"
                      onChange={onChange}
                      isError={errors.startMonth}
                    />
                  )}
                  name="startMonth"
                />
              </View>
              <View style={styles.dropdownWrapper}>
                <Controller
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { onChange, value } }) => (
                    <FormDropdown
                      label="Start year"
                      data={YEARS}
                      labelField="label"
                      valueField="value"
                      value={value}
                      search
                      searchPlaceholder='Search...'
                      placeholder="Select year"
                      onChange={onChange}
                      isError={errors.startYear}
                    />
                  )}
                  name="startYear"
                />
              </View>
            </View>

            <View style={[styles.monthContainer, watch('currentWorkplace') && { display: 'none' }]}>
              <View style={[styles.dropdownWrapper, styles.firstDropdown]}>
                <Controller
                  control={control}
                  rules={{ required: watch('currentWorkplace') ? false : true }}
                  render={({ field: { onChange, value } }) => (
                    <FormDropdown
                      label="End month"
                      data={MONTHS}
                      labelField="label"
                      valueField="value"
                      value={value}
                      search
                      searchPlaceholder='Search...'
                      placeholder="Select month"
                      onChange={onChange}
                      isError={errors.endMonth}
                    />
                  )}
                  name="endMonth"
                />
              </View>
              <View style={styles.dropdownWrapper}>
                <Controller
                  control={control}
                  rules={{ required: watch('currentWorkplace') ? false : true }}
                  render={({ field: { onChange, value } }) => (
                    <FormDropdown
                      label="End year"
                      data={YEARS}
                      labelField="label"
                      valueField="value"
                      value={value}
                      search
                      searchPlaceholder='Search...'
                      placeholder="Select year"
                      onChange={onChange}
                      isError={errors.endYear}
                    />
                  )}
                  name="endYear"
                />
              </View>
            </View>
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
    gap: 16,
  },
  monthContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dropdownWrapper: {
    width: '48%',
  },
  firstDropdown: {
    marginRight: '4%',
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
