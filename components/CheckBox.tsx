import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from '../styles/Theme';
import CustomText from './CustomText';
import { FieldError } from 'react-hook-form';

interface CheckBoxProps {
  label?: string;
  selected?: string | boolean;
  isError?: FieldError | undefined;
  onPress: () => void;
}

const CheckBox = ({ label, selected, isError, onPress }: CheckBoxProps) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={[styles.btn, selected && styles.btnActive, isError && styles.btnError]}></View>
      {label && <CustomText style={styles.labeL}>{label}</CustomText>}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  btn: {
    width: 16,
    height: 16,
    borderWidth: 1,
    borderColor: COLORS.darkGray,
  },
  btnActive: {
    backgroundColor: COLORS.apricot,
    // borderColor: COLORS.peach,
  },
  btnError: {
    borderColor: COLORS.red,
  },
  labeL: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: COLORS.darkGray,
    marginLeft: 10,
    fontWeight: 600,
  },
});

export default CheckBox;
