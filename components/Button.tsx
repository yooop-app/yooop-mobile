import { ActivityIndicator, StyleSheet, TouchableOpacity, View } from 'react-native';
import CustomText from './CustomText';
import { COLORS } from '../styles/Theme';

interface ButtonProps {
  loading?: boolean;
  type?: string;
  title?: string;
  onPress?: () => void;
  disabled?: boolean;
}

const Button = ({ loading, type, title, onPress, disabled }: ButtonProps) => {
  return (
    <>
      {loading ? (
        <View style={type === 'outline' ? styles.btnOutline : styles.btn}>
          <ActivityIndicator color={type === 'outline' ? COLORS.black : COLORS.white} />
        </View>
      ) : (
        <TouchableOpacity
          disabled={disabled}
          style={[type === 'outline' ? styles.btnOutline : styles.btn, disabled && { opacity: 0.6 }]}
          onPress={onPress}>
          <CustomText style={type === 'outline' ? styles.btnOutlineText : styles.btnText}>{title}</CustomText>
        </TouchableOpacity>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  btn: {
    backgroundColor: COLORS.black,
    width: '100%',
    borderWidth: 2,
    borderColor: COLORS.black,
    borderRadius: 16,
    minHeight: 64,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  btnText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: COLORS.white,
  },
  btnOutline: {
    backgroundColor: 'transparent',
    width: '100%',
    borderWidth: 2,
    borderColor: COLORS.black,
    borderRadius: 16,
    minHeight: 64,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  btnOutlineText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: COLORS.black,
  },
});

export default Button;
