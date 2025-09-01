import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { CustomText, CustomTextInput } from '../components';
import { COLORS } from '../styles/Theme';
import { FieldError } from 'react-hook-form';

interface FormInputMultilineProps {
  label?: string;
  placeholder?: string;
  autoCapitalize?: any;
  autoCorrect?: boolean;
  spellCheck?: boolean;
  secureTextEntry?: boolean;
  numberOfLines?: number;
  value?: any;
  editable?: boolean;
  onChangeText?: (value: any) => void;
  isError?: FieldError | boolean | undefined;
  disabled?: boolean;
}

const FormInputMultiline = ({
  label,
  placeholder,
  autoCapitalize,
  autoCorrect,
  spellCheck,
  secureTextEntry,
  numberOfLines,
  value,
  editable,
  onChangeText,
  isError,
  disabled,
}: FormInputMultilineProps) => {
  const [isFocused, setIsFocused] = useState<boolean>(false);

  return (
    <View style={styles.formControl}>
      {label && <CustomText style={styles.label}>{label}</CustomText>}
      <CustomTextInput
        style={[styles.input, isFocused && !isError && styles.inputFocused, isError && styles.inputError, disabled && styles.disabled]}
        placeholder={placeholder}
        placeholderTextColor={COLORS.gray}
        autoCapitalize={autoCapitalize || 'none'}
        autoCorrect={autoCorrect || false}
        spellCheck={spellCheck || false}
        secureTextEntry={secureTextEntry || false}
        multiline={true}
        numberOfLines={numberOfLines || 10}
        value={value}
        editable={editable}
        onChangeText={text => onChangeText && onChangeText(text)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  formControl: {
    marginBottom: 16,
  },
  label: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 14,
    color: COLORS.darkGray,
    marginBottom: 8,
  },
  input: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 16,
    color: COLORS.black,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    backgroundColor: COLORS.lightGray,
    borderRadius: 16,
    width: '100%',
    minHeight: 140,
    textAlignVertical: 'top',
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
});

export default FormInputMultiline;
