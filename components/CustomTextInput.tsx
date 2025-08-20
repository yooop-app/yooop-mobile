import React, { JSX } from 'react';
import { TextInput, TextInputProps } from 'react-native';

interface CustomTextInputProps extends TextInputProps {
  style?: TextInputProps['style'];
}

const CustomTextInput = ({ style, ...props }: CustomTextInputProps): JSX.Element => (
  <TextInput style={style} allowFontScaling={false} {...props} />
);

export default CustomTextInput;
