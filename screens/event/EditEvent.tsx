import { SafeAreaView } from 'react-native-safe-area-context';
import {
  BottomActionModal,
  Button,
  DatePicker,
  DatePickerInput,
  FormInput,
  FormInputMultiline,
  HeaderNavigation,
  UploadMedia,
} from '../../components';
import { Layout } from '../../styles';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { StyleSheet, View } from 'react-native';
import FormDropdown from '../../components/FormDropdown';
import { useEditPost, useFetchPost } from '../../hooks';
import { Controller, useForm } from 'react-hook-form';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { format, parse } from 'date-fns';
import { RouteProp, useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';
import { NavigationProps, RootStackParamList } from '../../types';
import CheckBox from '../../components/CheckBox';
import { mapPost } from '../post/mappers';
import ScreenLoading from '../ScreenLoading';
import Toast from 'react-native-toast-message';

type EditEventRouteProp = RouteProp<RootStackParamList, 'EditEvent'>;

const EditEvent = () => {
  const route = useRoute<EditEventRouteProp>();
  const { postId } = route.params;
  const navigation = useNavigation<NavigationProps<'CreateEvent'>>();
  const {
    control,
    handleSubmit,
    setValue,
    resetField,
    formState: { errors },
  } = useForm({
    defaultValues: {
      mediaUrls: [],
      title: '',
      locationName: '',
      startDate: '',
      startTime: '',
      endDate: '',
      endTime: '',
      eventType: '',
      content: '',
      availableSeats: '',
    },
  });

  const eventTypes = [
    {
      key: 'On-site',
      value: 'On-site',
    },
    {
      key: 'Online',
      value: 'Online',
    },
    {
      key: 'On-site & online',
      value: 'On-site & online',
    },
  ];

  const { data, isPending, isFetching, refetch } = useFetchPost(postId);

  const { mutate: editEvent, isPending: isEventPending } = useEditPost();

  const [showEndDate, setShowEndDate] = useState<boolean>(false);

  const convertStringTimeToDate = (time: string): Date => {
    const baseDateStr = new Date().toISOString().split('T')[0];

    const trimmedTime = time.trim().toLowerCase();

    const dateFormat =
      trimmedTime.includes('am') || trimmedTime.includes('pm')
        ? 'yyyy-MM-dd hh:mm a' // 12-hour clock with am/pm
        : 'yyyy-MM-dd HH:mm'; // 24-hour clock

    const fullDateTimeStr: string = `${baseDateStr} ${trimmedTime}`;

    const parsedDate: Date = parse(fullDateTimeStr, dateFormat, new Date());

    return parsedDate;
  };

  useEffect(() => {
    if (data) {
      const post = mapPost(data);

      if (post.endDate || post.endTime) {
        setShowEndDate(true);
      }

      setValue('mediaUrls', post.mediaUrls as []);
      setValue('title', post.title);
      setValue('startDate', post.startDate);
      setValue('startTime', post.startTime && convertStringTimeToDate(post.startTime)?.toString());
      setValue('endDate', post.endDate);
      setValue('endTime', post.endDate && convertStringTimeToDate(post.endTime)?.toString());
      setValue('eventType', post.eventType);
      setValue('locationName', post.locationName);
      setValue('content', post.content);
      setValue('availableSeats', post.availableSeats?.toString());
    }
  }, [data, setValue]);

  useFocusEffect(
    useCallback(() => {
      refetch();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
  );

  const startDateBottomSheetModalRef = useRef<BottomSheetModal>(null);
  const startTimeBottomSheetModalRef = useRef<BottomSheetModal>(null);
  const endDateBottomSheetModalRef = useRef<BottomSheetModal>(null);
  const endTimeBottomSheetModalRef = useRef<BottomSheetModal>(null);

  const handleStartDateSheetModal = useCallback(() => {
    startDateBottomSheetModalRef.current?.present();
  }, []);

  const handleStartTimeSheetModal = useCallback(() => {
    startTimeBottomSheetModalRef.current?.present();
  }, []);

  const handleEndDateSheetModal = useCallback(() => {
    endDateBottomSheetModalRef.current?.present();
  }, []);

  const handleEndTimeSheetModal = useCallback(() => {
    endTimeBottomSheetModalRef.current?.present();
  }, []);

  const handleDateTimeSubmit = useCallback((ref: any, _: any) => {
    ref.current?.dismiss();
  }, []);

  const onSubmit = ({
    mediaUrls,
    title,
    startDate,
    startTime,
    endDate,
    endTime,
    eventType,
    locationName,
    content,
    availableSeats,
  }: {
    mediaUrls: Array<string>;
    title: string;
    startDate: string;
    startTime: string;
    endDate: string;
    endTime: string;
    eventType: string;
    locationName: string;
    content: string;
    availableSeats: string;
  }) => {
    const sDate = new Date(startDate).toISOString();
    const sTime = format(new Date(startTime), 'hh:mm aaa');
    const eDate = endDate ? new Date(endDate).toISOString() : undefined;
    const eTime = endTime ? format(new Date(endTime), 'hh:mm aaa') : undefined;
    const seats = Number(availableSeats);
    editEvent(
      {
        postId,
        mediaUrls,
        title,
        startDate: sDate,
        startTime: sTime,
        endDate: eDate,
        endTime: eTime,
        eventType,
        ...(locationName && { locationName }),
        content,
        availableSeats: seats,
      },
      {
        onSuccess: () => {
          navigation.goBack();
          Toast.show({
            type: 'success',
            text1: 'Success',
            text2: 'You have successfully edited your event.',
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

  const handleShowEndDate = () => {
    resetField('endDate');
    resetField('endTime');
    setShowEndDate(!showEndDate);
  };

  if (isPending || isFetching) {
    return (
      <SafeAreaView style={Layout.flex}>
        <HeaderNavigation title="Edit event" />

        <View style={Layout.flex}>
          <ScreenLoading />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
      <HeaderNavigation title="Edit event" />

      <KeyboardAwareScrollView>
        <View style={Layout.safePadding}>
          <View style={styles.form}>
            <Controller
              control={control}
              rules={{ required: false }}
              render={({ field: { onChange, value } }) => (
                <UploadMedia
                  inputLabel="Event media (optional)"
                  uploadTitle="Upload file here"
                  uploadSubtitle="This file has to be up to 20mb in formats: JPG, JPEG, PNG, WEBP, HEIC, HEIF, MOV and MP4"
                  initMedia={value?.[0] || ''}
                  mediaType="mixed"
                  onSubmit={mediaUrl => onChange([mediaUrl])}
                />
              )}
              name="mediaUrls"
            />

            <Controller
              control={control}
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <FormInput label="Event title" placeholder="Event name" value={value} onChangeText={onChange} isError={errors.title} />
              )}
              name="title"
            />

            <View style={styles.inputsGroup}>
              <Controller
                control={control}
                rules={{ required: true }}
                render={({ field: { onChange, value } }) => (
                  <>
                    <DatePickerInput
                      containerStyle={Layout.flex}
                      label="Start date"
                      value={value && format(new Date(value), 'dd MMM yyyy')}
                      placeholder="Date"
                      icon="Calendar"
                      onPress={handleStartDateSheetModal}
                      isError={errors.startDate}
                    />

                    <BottomActionModal ref={startDateBottomSheetModalRef} onDismiss={() => onChange(undefined)}>
                      <DatePicker
                        label="Select start date"
                        selected={value}
                        minDate={new Date()}
                        onSubmit={selected => handleDateTimeSubmit(startDateBottomSheetModalRef, onChange(selected))}
                      />
                    </BottomActionModal>
                  </>
                )}
                name="startDate"
              />
              <View style={styles.inputsSeparator} />

              <Controller
                control={control}
                rules={{ required: true }}
                render={({ field: { onChange, value } }) => (
                  <>
                    <DatePickerInput
                      containerStyle={Layout.flex}
                      label="Start time"
                      placeholder="00:00"
                      value={value && format(new Date(value), 'hh:mm')}
                      icon="Clock"
                      onPress={handleStartTimeSheetModal}
                      isError={errors.startTime}
                    />

                    <BottomActionModal ref={startTimeBottomSheetModalRef}>
                      <DatePicker
                        label="Select start time"
                        timePicker
                        selected={value ? value : new Date()}
                        onSubmit={selected => handleDateTimeSubmit(startTimeBottomSheetModalRef, onChange(selected))}
                      />
                    </BottomActionModal>
                  </>
                )}
                name="startTime"
              />
            </View>

            <View style={styles.checkbox}>
              <CheckBox label="Add end date and time" selected={showEndDate} onPress={handleShowEndDate} />
            </View>

            {showEndDate && (
              <View style={styles.inputsGroup}>
                <Controller
                  control={control}
                  rules={{ required: false }}
                  render={({ field: { onChange, value } }) => (
                    <>
                      <DatePickerInput
                        containerStyle={Layout.flex}
                        label="End date (optional)"
                        value={value && format(new Date(value), 'dd MMM yyyy')}
                        placeholder="Date"
                        icon="Calendar"
                        onPress={handleEndDateSheetModal}
                        isError={errors.endDate}
                      />

                      <BottomActionModal ref={endDateBottomSheetModalRef}>
                        <DatePicker
                          label="Select end date"
                          selected={value}
                          // minDate={start ? new Date(start) : new Date()}
                          minDate={new Date()}
                          onSubmit={selected => handleDateTimeSubmit(endDateBottomSheetModalRef, onChange(selected))}
                        />
                      </BottomActionModal>
                    </>
                  )}
                  name="endDate"
                />
                <View style={styles.inputsSeparator} />
                <Controller
                  control={control}
                  rules={{ required: false }}
                  render={({ field: { onChange, value } }) => (
                    <>
                      <DatePickerInput
                        containerStyle={Layout.flex}
                        label="End time (optional)"
                        placeholder="00:00"
                        value={value && format(new Date(value), 'hh:mm')}
                        icon="Clock"
                        onPress={handleEndTimeSheetModal}
                        isError={errors.endTime}
                      />

                      <BottomActionModal ref={endTimeBottomSheetModalRef}>
                        <DatePicker
                          label="Select end time"
                          timePicker
                          selected={value ? value : new Date()}
                          onSubmit={selected => handleDateTimeSubmit(endTimeBottomSheetModalRef, onChange(selected))}
                        />
                      </BottomActionModal>
                    </>
                  )}
                  name="endTime"
                />
              </View>
            )}

            <Controller
              control={control}
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <FormDropdown
                  label="Select type"
                  data={eventTypes}
                  placeholder="Event type"
                  labelField="key"
                  valueField="value"
                  value={value}
                  onChange={selected => onChange(selected.value)}
                  isError={errors.eventType}
                />
              )}
              name="eventType"
            />

            <Controller
              control={control}
              rules={{ required: false }}
              render={({ field: { onChange, value } }) => (
                <FormInput label="Location (optional)" placeholder="Enter location" value={value} onChangeText={onChange} />
              )}
              name="locationName"
            />

            <Controller
              control={control}
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <FormInput
                  label="Available seats"
                  placeholder="Enter available seats"
                  value={value}
                  keyboardType="numeric"
                  onChangeText={onChange}
                  isError={errors.availableSeats}
                />
              )}
              name="availableSeats"
            />

            <Controller
              control={control}
              rules={{ required: true }}
              render={({ field: { onChange, value } }) => (
                <FormInputMultiline
                  label="Description"
                  placeholder="Write description..."
                  value={value}
                  onChangeText={onChange}
                  isError={errors.content}
                />
              )}
              name="content"
            />
          </View>

          <Button title="Save" loading={isEventPending} onPress={handleSubmit(onSubmit)} />
        </View>
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  form: {
    marginBottom: 24,
  },
  inputsGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  inputsSeparator: {
    marginLeft: 8,
    marginRight: 8,
  },
  checkbox: {
    marginTop: 10,
    marginBottom: 16,
  },
});

export default EditEvent;
