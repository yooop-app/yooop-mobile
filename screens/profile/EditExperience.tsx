import { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { useNavigation, useRoute } from '@react-navigation/native';

import { useEditExperience } from '../../hooks/profile/useEditExperience';
import { useDeleteExperience } from '../../hooks/profile/useDeleteExperience';

import { Button, CustomText, FormInput, HeaderNavigation } from '../../components';
import CheckBox from '../../components/CheckBox';
import QuestionModal from '../../components/modals/QuestionModal';
import FormDropdown from '../../components/FormDropdown';

import ScreenLoading from '../ScreenLoading';
import { Layout } from '../../styles';
import { COLORS, SPACES } from '../../styles/Theme';
import { Experience } from '../../models';
import { MONTHS, YEARS, findMonthByLabel, findYearByValue } from '../../utils/enums';

const EditExperience = () => {
  const route = useRoute();
  const { experience } = route.params as { experience: Experience };
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const navigation = useNavigation();
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm({
    defaultValues: {
      title: '',
      companyName: '',
      locationName: '',
      currentWorkplace: false,
      startMonth: null as any,
      endMonth: null as any,
      startYear: null as any,
      endYear: null as any,
    },
  });

  const { mutate: editExperience, isPending: isEditExperiencePending } = useEditExperience();
  const { mutate: deleteExperience } = useDeleteExperience();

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

    editExperience(
      {
        _id: experience._id,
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

  useEffect(() => {
    if (experience) {
      const startMonth = new Intl.DateTimeFormat('en-US', { month: 'long' }).format(new Date(experience.startDate));
      const startYear = new Date(experience.startDate).getFullYear();
      const endMonth = new Intl.DateTimeFormat('en-US', { month: 'long' }).format(new Date(experience.endDate));
      const endYear = new Date(experience.endDate).getFullYear();

      setValue('title', experience.title as string);
      setValue('companyName', experience.companyName as string);
      setValue('locationName', experience.locationName as string);
      setValue('currentWorkplace', experience.currentWorkplace as boolean);
      setValue('startMonth', findMonthByLabel(startMonth));
      setValue('endMonth', findMonthByLabel(endMonth));
      setValue('startYear', findYearByValue(startYear));
      setValue('endYear', findYearByValue(endYear));
    }
  }, [experience, setValue]);

  const handleDeleteAccount = () => {
    deleteExperience(experience._id, {
      onSuccess: () => {
        setIsDeleteModalVisible(false);
        navigation.goBack();
      },
    });
  };

  if (!experience) {
    return (
      <SafeAreaView style={Layout.flex}>
        <HeaderNavigation title="Edit experience" />

        <View style={Layout.flex}>
          <ScreenLoading />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
      <HeaderNavigation title="Edit experience" />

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

            <View style={[styles.monthContainer, SPACES['mTop-16']]}>
              <View style={[styles.dropdownWrapper, styles.firstDropdown]}>
                <Controller
                  control={control}
                  rules={{ required: true }}
                  render={({ field: { onChange, value } }) => (
                    <FormDropdown
                      label="Start month*"
                      data={MONTHS}
                      labelField="label"
                      valueField="value"
                      value={value}
                      search
                      searchPlaceholder='Search...'
                      placeholder="Select month"
                      onChange={onChange}
                      isError={!!errors.startMonth}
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
                      label="Start year*"
                      data={YEARS}
                      labelField="label"
                      valueField="value"
                      value={value}
                      search
                      searchPlaceholder='Search...'
                      placeholder="Select year"
                      onChange={onChange}
                      isError={!!errors.startYear}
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
                      label="End month*"
                      data={MONTHS}
                      labelField="label"
                      valueField="value"
                      value={value}
                      search
                      searchPlaceholder='Search...'
                      placeholder="Select month"
                      onChange={onChange}
                      isError={!!errors.endMonth}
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
                      label="End year*"
                      data={YEARS}
                      labelField="label"
                      valueField="value"
                      value={value}
                      search
                      searchPlaceholder='Search...'
                      placeholder="Select year"
                      onChange={onChange}
                      isError={!!errors.endYear}
                    />
                  )}
                  name="endYear"
                />
              </View>
            </View>
          </View>

          <Button title="Save" loading={isEditExperiencePending} onPress={handleSubmit(onSubmit)} />

          <TouchableOpacity style={styles.btnDelete} onPress={() => setIsDeleteModalVisible(true)}>
            <CustomText style={styles.btnDeleteText}>Delete experience</CustomText>
          </TouchableOpacity>
        </View>
      </KeyboardAwareScrollView>

      <QuestionModal
        isVisible={isDeleteModalVisible}
        isDelete
        title="Are you sure you want to delete this experience?"
        btnSubmitTitle="Delete"
        btnCloseTitle="Cancel"
        onSubmit={handleDeleteAccount}
        onClose={() => setIsDeleteModalVisible(false)}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  form: {
    marginBottom: 24,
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

export default EditExperience;
