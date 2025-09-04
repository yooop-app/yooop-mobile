import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../styles/Theme';
import CustomText from './CustomText';

const TabSwitch = ({
  tab1,
  tab2,
  selected,
  onPress,
}: {
  tab1: string;
  tab2: string;
  selected: string;
  onPress: (value: string) => void;
}) => {
  return (
    <View style={styles.tabs}>
      <TouchableOpacity style={[styles.tab, selected === tab1 && styles.tabActive]} onPress={() => onPress(tab1)}>
        <CustomText style={styles.tabTitle}>{tab1}</CustomText>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.tab, selected === tab2 && styles.tabActive]} onPress={() => onPress(tab2)}>
        <CustomText style={styles.tabTitle}>{tab2}</CustomText>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  tabs: {
    backgroundColor: COLORS.lightGray,
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderRadius: 12,
    padding: 4,
    marginBottom: 24
  },
  tab: {
    width: '50%',
    height: 40,
    justifyContent: 'center',
    alignContent: 'center',
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: COLORS.white,
  },
  tabTitle: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 12,
    color: COLORS.black,
    textAlign: 'center',
  },
});

export default TabSwitch;
