// import React, { JSX, useState } from 'react';
// import { StyleSheet, Image, View } from 'react-native';
// import { Dropdown } from 'react-native-element-dropdown';
// import { COLORS } from '../styles/Theme';
// import ArrowDown from '../assets/images/arrow_down_dark.png';
// import CustomText from './CustomText';
// import { FieldError } from 'react-hook-form';

// interface FromDropdownProps {
//   label?: string;
//   data: any;
//   placeholder?: string;
//   labelField: string;
//   valueField: string;
//   value?: any;
//   isError?: FieldError | undefined;
//   onChange: (item: any) => void;
// }

// const FormDropdown = ({ label, data, placeholder, labelField, valueField, value, isError, onChange }: FromDropdownProps): JSX.Element => {
//   const [isFocused, setIsFocused] = useState<boolean>(false);

//   return (
//     <View style={styles.formControl}>
//       {label && <CustomText style={styles.label}>{label}</CustomText>}
//       <Dropdown
//         mode="auto"
//         fontFamily="Inter-Regular"
//         showsVerticalScrollIndicator={false}
//         style={[styles.input, isFocused && styles.inputFocused, isError && styles.inputError]}
//         placeholderStyle={styles.placeholder}
//         selectedTextStyle={styles.selectedText}
//         containerStyle={styles.container}
//         itemContainerStyle={styles.itemContainer}
//         itemTextStyle={styles.itemText}
//         activeColor={COLORS.lightGray}
//         onFocus={() => setIsFocused(true)}
//         onBlur={() => setIsFocused(false)}
//         data={data}
//         placeholder={placeholder}
//         labelField={labelField}
//         valueField={valueField}
//         value={value}
//         onChange={onChange}
//         renderRightIcon={() => <Image source={ArrowDown} style={[styles.icon, isFocused && styles.rotate]} />}></Dropdown>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   formControl: {
//     marginBottom: 16,
//   },
//   label: {
//     fontFamily: 'PlusJakartaSans-SemiBold',
//     fontSize: 16,
//     color: COLORS.darkGray,
//     marginBottom: 10,
//   },
//   inputContainer: {},
//   input: {
//     height: 56,
//     color: COLORS.darkGray,
//     borderWidth: 1,
//     borderColor: COLORS.gray,
//     borderRadius: 8,
//   },
//   inputFocused: {
//     borderColor: COLORS.pink,
//   },
//   inputError: {
//     borderColor: COLORS.warning,
//   },
//   selectedText: {
//     marginVertical: 15,
//     marginHorizontal: 20,
//     fontSize: 16,
//     color: COLORS.darkGray,
//   },
//   placeholder: {
//     marginVertical: 15,
//     marginHorizontal: 20,
//     fontSize: 16,
//     color: COLORS.lightBlue,
//   },
//   container: {
//     borderRadius: 8,
//   },
//   itemContainer: {
//     paddingHorizontal: 3,
//   },
//   itemText: {
//     fontSize: 16,
//     color: COLORS.darkGray,
//   },
//   icon: {
//     width: 24,
//     height: 24,
//     marginVertical: 15,
//     marginRight: 20,
//   },
//   rotate: {
//     transform: [{ rotate: '180deg' }],
//   },
// });

// export default FormDropdown;
