import { Image, StyleSheet, View } from 'react-native';
import CustomText from '../CustomText';
import { Layout } from '../../styles';
import eventCalendar from '../../assets/images/event_calendar.png';
import eventLocation from '../../assets/images/event_location.png';
import eventPeople from '../../assets/images/event_people.png';
import { COLORS, SPACES } from '../../styles/Theme';

const PostEventInfo = () => {
  return (
    <View style={styles.infoContainer}>
      <View style={styles.infoContent}>
        <Image source={eventCalendar} style={Layout.icon16} />

        <View style={[Layout.row, Layout.alignCenter, SPACES['mLeft-8']]}>
          <CustomText style={styles.infoText}>19.01.2023.</CustomText>
          <View style={styles.dot} />
          <CustomText style={styles.infoText}>16:00</CustomText>
          <View style={styles.dot} />
          <CustomText style={styles.infoText}>Offline event</CustomText>
        </View>
      </View>

      <View style={styles.infoContent}>
        <Image source={eventLocation} style={Layout.icon16} />

        <View style={SPACES['mLeft-8']}>
          <CustomText style={styles.infoText}>Bel Expo, Belgrade, Serbia</CustomText>
        </View>
      </View>

      <View style={[styles.infoContent, SPACES['mBottom-0']]}>
        <Image source={eventPeople} style={Layout.icon16} />

        <View style={SPACES['mLeft-8']}>
          <CustomText style={styles.infoText}>Available seats: 56</CustomText>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  infoContainer: {
    marginTop: 12,
  },
  infoContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoText: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 12,
    color: COLORS.textBlack,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 100,
    backgroundColor: COLORS.midGray,
    marginLeft: 8,
    marginRight: 8,
  },
});

export default PostEventInfo;
