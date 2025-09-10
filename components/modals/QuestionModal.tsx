import React, { JSX } from 'react';
import { ActivityIndicator, Modal, StyleSheet, TouchableOpacity, View } from 'react-native';
import CustomText from '../CustomText';
import { COLORS, SPACES } from '../../styles/Theme';
import LinearGradient from 'react-native-linear-gradient';
import FormInput from '../FormInput';
import { Controller, useForm } from 'react-hook-form';
import { Enums } from '../../utils';
import Button from '../Button';

interface QuestionModalProps {
  isVisible: boolean;
  title?: string;
  subtitle?: string;
  btnSubmitTitle?: string;
  submitLoading?: boolean;
  btnCloseTitle?: string;
  isDelete?: boolean;
  isProfile?: boolean;
  onSubmit: (value?: string) => void;
  onClose: () => void;
}

const QuestionModal = ({
  isVisible,
  title,
  subtitle,
  btnSubmitTitle,
  btnCloseTitle,
  isDelete,
  isProfile,
  submitLoading,
  onSubmit,
  onClose,
}: QuestionModalProps): JSX.Element => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      input: '',
    },
  });

  return (
    <Modal animationType="fade" transparent={true} visible={isVisible}>
      <View style={styles.container}>
        <View style={styles.modalView}>
          <View style={SPACES['mBottom-30']}>
            <CustomText style={styles.title}>{title}</CustomText>
            {subtitle && <CustomText style={styles.subtitle}>{subtitle}</CustomText>}
          </View>

          {isDelete && isProfile && (
            <View style={SPACES['mBottom-24']}>
              <Controller
                control={control}
                rules={{ required: true, validate: value => value === 'DELETE' }}
                render={({ field: { onChange, value } }) => (
                  <FormInput placeholder="Type DELETE" value={value} onChangeText={onChange} isError={errors.input} />
                )}
                name="input"
              />
            </View>
          )}

          {btnSubmitTitle && (
            <TouchableOpacity
              disabled={submitLoading}
              style={styles.btn}
              onPress={!isDelete ? () => onSubmit() : handleSubmit(({ input }) => onSubmit(input))}>
              {submitLoading ? (
                <ActivityIndicator size="small" color={COLORS.white} />
              ) : (
                <CustomText style={styles.btnText}>{btnSubmitTitle}</CustomText>
              )}
            </TouchableOpacity>
          )}

          {btnCloseTitle && <Button type="outline" title="Cancel" onPress={() => onClose()} />}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  modalView: {
    margin: 40,
    borderRadius: 8,
    paddingHorizontal: 24,
    paddingVertical: 40,
    backgroundColor: COLORS.white,
    shadowColor: COLORS.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 24,
    color: COLORS.darkGray,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    textAlign: 'center',
    color: COLORS.lightBlue,
    marginTop: 16,
  },
  linearGradient: {
    borderRadius: 8,
  },
  btn: {
    minHeight: 64,
    borderWidth: 1,
    borderRadius: 16,
    borderColor: 'transparent',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.lightGray,
    marginBottom: 16,
  },
  btnText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: COLORS.red,
  },
});

export default QuestionModal;
