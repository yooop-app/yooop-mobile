import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';

import { COLORS } from '../../styles/Theme';
import CustomText from '../CustomText';

interface ErrorBannerProps {
  title: string;
  onDismiss: (value: boolean) => void;
}

const ErrorBanner = ({ title, onDismiss }: ErrorBannerProps) => {
  const handleClose = () => {
    onDismiss(true);
  };

  return (
    <View style={styles.container}>
      <CustomText style={styles.title}>{title}</CustomText>
      <TouchableOpacity onPress={() => handleClose()}>
        <CustomText style={styles.btn}>Dismiss</CustomText>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.warning,
    overflow: 'hidden',
    paddingHorizontal: 24,
    paddingVertical: 16,
    minHeight: 100,
  },
  title: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 12,
    lineHeight: 16,
    color: COLORS.white,
    marginBottom: 16,
  },
  btn: {
    fontFamily: 'PlusJakartaSans-Bold',
    color: COLORS.white,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    textDecorationLine: 'underline',
  },
});

export default ErrorBanner;
