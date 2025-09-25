import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { StyleSheet, View } from 'react-native';
import CustomText from '../CustomText';
import { COLORS, SPACES } from '../../styles/Theme';

const BottomActionModal = ({ ref, actionTitle, actionSubtitle, children, onDismiss }: any) => {
  return (
    <BottomSheetModal ref={ref} onDismiss={onDismiss}>
      <BottomSheetView>
        <View style={styles.container}>
          <View style={SPACES['mBottom-24']}>
            {actionTitle && <CustomText style={styles.title}>{actionTitle}</CustomText>}
            {actionSubtitle && <CustomText style={styles.subtitle}>{actionSubtitle}</CustomText>}
          </View>

          {children}
        </View>
      </BottomSheetView>
    </BottomSheetModal>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingLeft: 20,
    paddingRight: 20,
    paddingBottom: 20
  },
  title: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: COLORS.black,
    textAlign: 'center',
    marginTop: 16,
  },
  subtitle: {
    fontFamily: 'PlusJakartaSans-Medium',
    fontSize: 16,
    color: COLORS.black,
    textAlign: 'center',
    marginTop: 4,
  },
});

export default BottomActionModal;
