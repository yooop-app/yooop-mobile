import React, { JSX } from 'react';
import { StyleSheet, View, Image, ViewStyle, TouchableOpacity } from 'react-native';

import Layout from '../styles/Layout';
import { COLORS } from '../styles/Theme';
import CustomTextInput from './CustomTextInput';
import CustomText from './CustomText';

import { FieldError } from 'react-hook-form';

import calendar from '../assets/images/calendar.png';
import clock from '../assets/images/clock.png';

type DatePickerInputProps = {
  containerStyle?: ViewStyle;
  label?: string;
  placeholder?: string;
  value?: string | undefined;
  icon?: string;
  isError?: FieldError | boolean | undefined;
  disabled?: boolean;
  onPress: () => void;
};

const DatePickerInput = ({
  containerStyle,
  label,
  placeholder,
  value,
  onPress,
  icon,
  isError,
  disabled,
}: DatePickerInputProps): JSX.Element => {
  const showIcon = (ic: string) => {
    switch (ic) {
      case 'Calendar':
        return calendar;
      case 'Clock':
        return clock;
      default:
        return null;
    }
  };

  return (
    <View style={[styles.formControl, containerStyle]}>
      {label && <CustomText style={styles.label}>{label}</CustomText>}
      <View style={Layout.relative}>
        <TouchableOpacity onPress={onPress}>
          <CustomTextInput
            style={[styles.input, isError && styles.inputError, icon && styles.inputWithIcon, disabled && styles.disabled]}
            placeholder={placeholder}
            placeholderTextColor={COLORS.gray}
            value={value}
            editable={false}
            pointerEvents="none"
          />
          {icon && (
            <View style={styles.iconPosition}>
              <Image source={showIcon(icon)} style={styles.icon} />
            </View>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  gradientContainer: {
    borderRadius: 18,
  },
  innerContainer: {
    padding: 2,
  },
  formControl: {
    marginBottom: 16,
  },
  label: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 14,
    color: COLORS.darkGray,
    marginBottom: 8,
  },
  smallLabel: {
    fontSize: 12,
    marginBottom: 8,
  },
  input: {
    width: '100%',
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 16,
    color: COLORS.black,
    height: 64,
    backgroundColor: COLORS.lightGray,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: 16,
    paddingTop: 15,
    paddingLeft: 20,
    paddingBottom: 15,
    paddingRight: 20,
  },
  inputFocused: {
    borderColor: COLORS.pink,
  },
  inputError: {
    borderColor: COLORS.warning,
  },
  disabled: {
    backgroundColor: COLORS.gray,
    pointerEvents: 'none',
    color: COLORS.white,
  },
  inputWithIcon: {
    paddingRight: 60,
  },
  iconPosition: {
    position: 'absolute',
    top: 20,
    right: 20,
  },
  icon: {
    height: 24,
    width: 24,
  },
});

export default DatePickerInput;
