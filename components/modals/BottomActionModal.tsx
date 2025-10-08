import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { StyleSheet, View } from 'react-native';
import CustomText from '../CustomText';
import { COLORS, SPACES } from '../../styles/Theme';
import { Layout } from '../../styles';

const BottomActionModal = ({ ref, actionTitle, actionSubtitle, children, index, snapPoints }: any) => {
  return (
    <BottomSheetModal ref={ref} index={index} snapPoints={snapPoints} enableContentPanningGesture={false}>
      <BottomSheetView style={snapPoints && Layout.h100}>
        <View style={[styles.container, snapPoints && Layout.flex]}>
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
    paddingBottom: 20,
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
