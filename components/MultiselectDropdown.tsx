import React, { useState } from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { MultiSelect } from 'react-native-element-dropdown';
import CustomText from './CustomText';
import { COLORS } from '../styles/Theme';
import { FieldError } from 'react-hook-form';
import chevronDown from '../assets/images/chevron_down.png';
import Close from '../assets/images/close.png';

interface MultiselectDropdownProps {
  label?: string;
  data: any;
  placeholder?: string;
  labelField: string;
  valueField: string;
  value?: any;
  isError?: FieldError | boolean | undefined;
  search?: boolean,
  searchPlaceholder?: string;
  onChange: (item: any) => void;
}

const MultiselectDropdown = ({ label, data, placeholder, labelField, valueField, value, isError, search, searchPlaceholder, onChange }: MultiselectDropdownProps) => {
  const [isFocused, setIsFocused] = useState<boolean>(false);

  return (
    <View style={styles.formControl}>
      {label && <CustomText style={styles.label}>{label}</CustomText>}
      <MultiSelect
        mode="auto"
        fontFamily="Inter-Regular"
        style={[styles.input, isFocused && styles.inputFocused, isError && styles.inputError]}
        placeholderStyle={styles.placeholder}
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
        renderSelectedItem={(item, unSelect) => (
          <TouchableOpacity onPress={() => unSelect && unSelect(item)}>
            <View style={styles.selected}>
              <CustomText style={styles.selectedText}>{item.label}</CustomText>
              <Image source={Close} style={styles.selectedIcon} />
            </View>
          </TouchableOpacity>
        )}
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
  selected: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    backgroundColor: COLORS.white,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: COLORS.pink,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginRight: 12,
  },
  selectedText: {
    fontSize: 14,
    color: COLORS.black,
    marginRight: 6,
  },
  selectedIcon: {
    width: 14,
    height: 14,
  },
  placeholder: {
    marginVertical: 15,
    marginHorizontal: 20,
    fontSize: 16,
    color: COLORS.gray,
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
    marginHorizontal: 8,
    borderRadius: 8,
  },
  container: {
    borderRadius: 8,
  },
  itemContainer: {
    paddingHorizontal: 3,
  },
  itemText: {
    fontSize: 16,
    color: COLORS.black,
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

export default MultiselectDropdown;
