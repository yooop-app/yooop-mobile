import React, { JSX, useState } from 'react';
import { StyleSheet, Image, View } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { FieldError } from 'react-hook-form';

import { COLORS } from '../styles/Theme';
import CustomText from './CustomText';

import chevronDown from '../assets/images/chevron_down.png';

interface FromDropdownProps {
  label?: string;
  data: any;
  placeholder?: string;
  labelField: string;
  valueField: string;
  value?: any;
  search?: boolean;
  searchPlaceholder?: string;
  isError?: FieldError | boolean | undefined;
  onChange: (item: any) => void;
}

const FormDropdown = ({
  label,
  data,
  placeholder,
  labelField,
  valueField,
  value,
  search,
  searchPlaceholder,
  isError,
  onChange,
}: FromDropdownProps): JSX.Element => {
  const [isFocused, setIsFocused] = useState<boolean>(false);

  return (
    <View style={styles.formControl}>
      {label && <CustomText style={styles.label}>{label}</CustomText>}
      {/* eslint-disable-next-line react/self-closing-comp */}
      <Dropdown
        mode="auto"
        fontFamily="PlusJakartaSans-Regular"
        showsVerticalScrollIndicator={false}
        style={[styles.input, isFocused && styles.inputFocused, isError && styles.inputError]}
        placeholderStyle={styles.placeholder}
        selectedTextStyle={styles.selectedText}
        containerStyle={styles.container}
        itemContainerStyle={styles.itemContainer}
        itemTextStyle={styles.itemText}
        activeColor={COLORS.lightGray}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        data={data}
        placeholder={placeholder}
        labelField={labelField}
        valueField={valueField}
        value={value}
        onChange={onChange}
        search={search}
        searchPlaceholder={searchPlaceholder}
        inputSearchStyle={styles.searchInput}
        maxHeight={300}
        renderRightIcon={() => <Image source={chevronDown} style={[styles.icon, isFocused && styles.rotate]} />}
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
    height: 64,
    color: COLORS.black,
    backgroundColor: COLORS.lightGray,
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    borderRadius: 16,
  },
  inputFocused: {
    borderColor: COLORS.pink,
  },
  inputError: {
    borderColor: COLORS.warning,
  },
  selectedText: {
    marginVertical: 15,
    marginHorizontal: 20,
    fontSize: 16,
    color: COLORS.black,
  },
  placeholder: {
    marginVertical: 15,
    marginHorizontal: 20,
    fontSize: 16,
    color: COLORS.gray,
  },
  container: {
    borderRadius: 16,
  },
  itemContainer: {
    paddingHorizontal: 3,
  },
  itemText: {
    fontSize: 16,
    color: COLORS.black,
  },
  searchInput: {
    height: 40,
    fontSize: 16,
    color: COLORS.black,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray,
    borderBottomColor: COLORS.lightGray,
    paddingHorizontal: 2,
    marginHorizontal: 8,
    borderRadius: 8,
  },
  icon: {
    width: 24,
    height: 24,
    marginVertical: 15,
    marginRight: 20,
  },
  rotate: {
    transform: [{ rotate: '180deg' }],
  },
});

export default FormDropdown;
