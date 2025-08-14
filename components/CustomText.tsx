import React, { ReactNode } from 'react';
import { Text, TextProps } from 'react-native';

interface CustomTextProps extends TextProps {
  style?: TextProps['style'];
  children?: ReactNode | any;
}

const CustomText = ({ style, children, ...props }: CustomTextProps) => (
  <Text style={style} allowFontScaling={false} {...props}>
    {children}
  </Text>
);

export default CustomText;
