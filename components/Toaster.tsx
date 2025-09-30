import Toast, { ErrorToast, InfoToast, SuccessToast } from 'react-native-toast-message';
import { COLORS } from '../styles/Theme';
import { StyleSheet } from 'react-native';

const toastConfig = {
  success: (props: any) => (
    <SuccessToast
      {...props}
      style={styles.toastSuccess}
      text1Style={styles.toastTitle}
      text2Style={styles.toastSubtitle}
      text2NumberOfLines={4}
    />
  ),
  info: (props: any) => (
    <InfoToast
      {...props}
      style={styles.toastInfo}
      text1Style={styles.toastTitle}
      text2Style={styles.toastSubtitle}
      text2NumberOfLines={4}
    />
  ),
  error: (props: any) => (
    <ErrorToast
      {...props}
      style={styles.toastError}
      text1Style={styles.toastTitle}
      text2Style={styles.toastSubtitle}
      text2NumberOfLines={4}
    />
  ),
};

const TOP_OFFSET = 80;

const Toaster = () => {
  return <Toast config={toastConfig} topOffset={TOP_OFFSET} />;
};

const styles = StyleSheet.create({
  toastTitle: {
    fontFamily: 'PulsJakartaSans-Bold',
    fontSize: 14,
    color: COLORS.black,
  },
  toastSubtitle: {
    fontFamily: 'PulsJakartaSans-Regular',
    fontSize: 14,
    color: COLORS.black,
  },
  toastSuccess: {
    borderLeftColor: '#69C779',
  },
  toastInfo: {
    borderLeftColor: '#87CEFA',
  },
  toastError: {
    borderLeftColor: '#FE6301',
  },
});

export default Toaster;
