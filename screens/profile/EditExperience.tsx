import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, CustomText, FormInput, FormInputMultiline, HeaderNavigation, UploadPhoto } from '../../components';
import { Layout } from '../../styles';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { COLORS } from '../../styles/Theme';
import { useEffect, useState } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { mapUserProfile } from './mappers';
import ScreenLoading from '../ScreenLoading';
import { Experience, User } from '../../models';
import CheckBox from '../../components/CheckBox';
import { useEditExperience } from '../../hooks/profile/useEditExperience';
import { useDeleteExperience } from '../../hooks/profile/useDeleteExperience';
import QuestionModal from '../../components/modals/QuestionModal';
import { NavigationProps } from '../../types';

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

  const { mutate: editExperience, isPending: isEditExperiencePending } = useEditExperience();
  const { mutate: deleteExperience, isPending: isDeleteExperiencePending } = useDeleteExperience();

  const onSubmit = async (data: {
    title: string;
    companyName: string;
    locationName: string;
    currentWorkplace: boolean;
    startDate: string;
    endDate: string;
  }) => {
    editExperience(
      {
        _id: experience._id,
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

  useEffect(() => {
    if (experience) {
      setValue('title', experience.title as string);
      setValue('companyName', experience.companyName as string);
      setValue('locationName', experience.locationName as string);
      setValue('currentWorkplace', experience.currentWorkplace as boolean);
      setValue('startDate', experience.startDate as string);
      setValue('endDate', experience.endDate as string);
    }
  }, [experience, setValue]);

  const handleDeleteAccount = () => {
    console.log('EXPERIENCE >>>>>>', experience);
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
