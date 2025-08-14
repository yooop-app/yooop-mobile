import { ActivityIndicator, ColorValue, StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../styles/Theme';
import { CustomText } from '../components';
import { ReactNode } from 'react';
import { Layout } from '../styles';

interface ScreenLoadingProps {
  loaderSize?: number | 'small' | 'large';
  loaderColor?: ColorValue;
  text?: string;
  children?: ReactNode | any;
}

const ScreenLoading = ({ loaderSize, loaderColor, text, children }: ScreenLoadingProps) => {
  return (
    <SafeAreaView style={Layout.flex}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      {children}

      <View style={styles.loader}>
        <ActivityIndicator size={loaderSize} color={loaderColor} />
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
