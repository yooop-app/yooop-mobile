import { ActivityIndicator, ColorValue, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CustomText } from '../components';
import { ReactNode } from 'react';
import { Layout } from '../styles';
import { COLORS } from '../styles/Theme';

interface ScreenLoadingProps {
  loaderSize?: number | 'small' | 'large';
  loaderColor?: ColorValue;
  text?: string;
  children?: ReactNode | any;
}

const ScreenLoading = ({ loaderSize, loaderColor, text, children }: ScreenLoadingProps) => {
  return (
    <SafeAreaView style={Layout.flex}>
      {children}

      <View style={styles.loader}>
        <ActivityIndicator size={loaderSize || 'small'} color={loaderColor || COLORS.black} />
        {text && <CustomText style={styles.text}>{text}</CustomText>}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    textAlign: 'center',
    marginTop: 16,
  },
});

export default ScreenLoading;
