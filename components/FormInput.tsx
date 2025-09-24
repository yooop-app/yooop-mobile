import React, { JSX, useState } from 'react';
import { StyleSheet, View, Image, TouchableOpacity, KeyboardTypeOptions, ViewStyle } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';

import Layout from '../styles/Layout';
import { COLORS } from '../styles/Theme';
import CustomTextInput from './CustomTextInput';
import CustomText from './CustomText';

import eye from '../assets/images/eye_off.png';
import eyeOn from '../assets/images/eye_on.png';
import search from '../assets/images/search.png';
import close from '../assets/images/close.png';
import send from '../assets/images/send.png';
import { FieldError } from 'react-hook-form';

type FormInputProps = {
  containerStyle?: ViewStyle;
  label?: string;
  smallLabel?: boolean;
  placeholder?: string;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters' | undefined;
  autoCorrect?: boolean;
  spellCheck?: boolean;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions | undefined;
  value?: string | undefined;
  icon?: string;
  onChangeText?: (value: string) => void;
  onPressIn?: () => void;
  maxLength?: number;
  onIconPress?: () => void;
  onTouch?: () => void;
  isError?: FieldError | boolean | undefined;
  disabled?: boolean;
  editable?: boolean;
  readOnly?: boolean;
};

const FormInput = ({
  containerStyle,
  label,
  smallLabel,
  placeholder,
  autoCapitalize,
  autoCorrect,
  spellCheck,
  secureTextEntry,
  keyboardType,
  value,
  icon,
  onChangeText,
  onPressIn,
  maxLength,
  onIconPress,
  isError,
  disabled,
  editable,
  readOnly,
}: FormInputProps): JSX.Element => {
  const [isFocused, setIsFocused] = useState<boolean>(false);

  const showIcon = (ic: string) => {
    switch (ic) {
      case 'Eye':
        return eye;
      case 'EyeOn':
        return eyeOn;
      case 'Search':
        return search;
      case 'Close':
        return close;
      case 'Send':
        return send;
      default:
        return null;
    }
  };

  return (
    <View style={[styles.formControl, containerStyle]}>
      {label && <CustomText style={[styles.label, smallLabel && styles.smallLabel]}>{label}</CustomText>}
      <View style={Layout.relative}>
        {/* <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          colors={isFocused && !isError ? [COLORS.pink, COLORS.peach] : ['transparent', 'transparent']}
          style={styles.gradientContainer}>
          <View style={styles.innerContainer}> */}
        <CustomTextInput
          style={[
            styles.input,
            isFocused && !isError && styles.inputFocused,
            isError && styles.inputError,
            icon && styles.inputWithIcon,
            disabled && styles.disabled,
          ]}
          placeholder={placeholder}
          placeholderTextColor={COLORS.gray}
          autoCapitalize={autoCapitalize || 'none'}
          autoCorrect={autoCorrect || false}
          spellCheck={spellCheck || false}
          secureTextEntry={secureTextEntry || false}
          keyboardType={keyboardType || 'default'}
          value={value}
          editable={editable}
          onPressIn={() => onPressIn && onPressIn()}
          onChangeText={text => onChangeText && onChangeText(text)}
          maxLength={maxLength}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          readOnly={readOnly}
        />
        {icon && (
          <TouchableOpacity
            hitSlop={{ top: 16, bottom: 16, left: 16, right: 16 }}
            disabled={!icon.includes('Eye') && !icon.includes('Close') && !icon.includes('Send')}
            style={styles.iconPosition}
            onPress={onIconPress}>
            <Image source={showIcon(icon)} style={styles.icon} />
          </TouchableOpacity>
        )}
        {/* </View> */}
        {/* </LinearGradient> */}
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

export default FormInput;
