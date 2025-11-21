import { Image, StyleSheet, View } from 'react-native';
import CustomText from '../CustomText';
import { Layout } from '../../styles';
import eventCalendar from '../../assets/images/event_calendar.png';
import eventLocation from '../../assets/images/event_location.png';
import eventPeople from '../../assets/images/event_people.png';
import { COLORS, SPACES } from '../../styles/Theme';
import { Post } from '../../models';
import { formatDate } from '../../utils';

interface PostEventInfoProps {
  post: Post;
}

const PostEventInfo = ({ post }: PostEventInfoProps) => {

  return (
    <View style={styles.infoContainer}>
      <View style={styles.infoContent}>
        <Image source={eventCalendar} style={Layout.icon16} />

        <View style={[Layout.row, Layout.alignCenter, SPACES['mLeft-8']]}>
          <CustomText style={styles.infoText}>
            {post.startDate ? formatDate(post.startDate, 'short') : 'Date TBD'}
          </CustomText>
          {post.startTime && (
            <>
              <View style={styles.dot} />
              <CustomText style={styles.infoText}>{post.startTime}</CustomText>
            </>
          )}
          {post.eventType && (
            <>
              <View style={styles.dot} />
              <CustomText style={styles.infoText}>
                {post.eventType}
              </CustomText>
            </>
          )}
        </View>
      </View>

      <View style={styles.infoContent}>
        <Image source={eventLocation} style={Layout.icon16} />

        <View style={SPACES['mLeft-8']}>
          <CustomText style={styles.infoText}>
            {post.locationName || 'Location TBD'}
          </CustomText>
        </View>
      </View>

      <View style={[styles.infoContent, SPACES['mBottom-0']]}>
        <Image source={eventPeople} style={Layout.icon16} />

        <View style={[SPACES['mLeft-8'], Layout.row, Layout.alignCenter]}>
          <CustomText style={styles.infoText}>
            {post.availableSeats ? `Total seats: ${post.availableSeats}` : 'TBD'}
          </CustomText>
          {post.availableSeats && post.attendees && post.attendees.length > 0 && (
            <>
              <View style={styles.dot} />
              <CustomText style={styles.infoText}>
                {`Available seats: ${post.availableSeats - post.attendees.length}`}
              </CustomText>
            </>
          )}
          {post.attendees && post.attendees.length > 0 && (
            <>
              <View style={styles.dot} />
              <CustomText style={[styles.infoText, { color: COLORS.midGray }]}>
                {post.attendees.length} attending
              </CustomText>
            </>
          )}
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
