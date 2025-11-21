import React, { useState } from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { CustomText, CustomTextInput } from '../components';
import { COLORS } from '../styles/Theme';
import { FieldError } from 'react-hook-form';
import sendIcon from '../assets/images/send.png';

interface FormInputMultilineProps {
  label?: string;
  placeholder?: string;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters' | undefined;
  autoCorrect?: boolean;
  spellCheck?: boolean;
  secureTextEntry?: boolean;
  numberOfLines?: number;
  value?: any;
  editable?: boolean;
  onChangeText?: (value: any) => void;
  isError?: FieldError | boolean | undefined;
  disabled?: boolean;
  minHeight?: any;
  onIconPress?: () => void;
  send?: boolean;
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
  minHeight,
  onIconPress,
  send,
}: FormInputMultilineProps) => {
  const [isFocused, setIsFocused] = useState<boolean>(false);

  return (
    <View style={styles.formControl}>
      {label && <CustomText style={styles.label}>{label}</CustomText>}
      <CustomTextInput
        style={[
          styles.input,
          // eslint-disable-next-line react-native/no-inline-styles
          { minHeight: minHeight ? minHeight : 140 },
          isFocused && !isError && styles.inputFocused,
          isError && styles.inputError,
          disabled && styles.disabled,
          send && styles.inputWithIcon,
        ]}
        placeholder={placeholder}
        placeholderTextColor={COLORS.gray}
        autoCapitalize={autoCapitalize || 'sentences'}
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
      {send && (
        <TouchableOpacity hitSlop={{ top: 16, bottom: 16, left: 16, right: 16 }} style={styles.iconPosition} onPress={onIconPress}>
          <Image source={sendIcon} style={styles.icon} />
        </TouchableOpacity>
      )}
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
  iconPosition: {
    position: 'absolute',
    top: 14,
    right: 20,
  },
  inputWithIcon: {
    paddingRight: 60,
  },
  icon: {
    height: 24,
    width: 24,
  },
});

export default FormInputMultiline;
