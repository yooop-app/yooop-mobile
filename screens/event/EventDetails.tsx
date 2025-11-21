import { View, ScrollView, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CustomText, HeaderNavigation, Button, PostEventInfo, UserListModal, BottomActionModal } from '../../components';
import { Layout } from '../../styles';
import { COLORS, SPACES } from '../../styles/Theme';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../types/navigationTypes';
import { NavigationProps } from '../../types';
import avatar from '../../assets/images/avatar.png';
import { useAttendEvent, useFetchPost } from '../../hooks/feed';
import { useCallback, useRef, useState } from 'react';
import { useAtom } from 'jotai';
import { sessionStore } from '../../store/SessionStore';
import { User } from '../../models';
import ScreenLoading from '../ScreenLoading';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import postPlaceholder from '../../assets/images/post_placeholder.png';
import { isBefore, parse } from 'date-fns';
import LinearGradient from 'react-native-linear-gradient';
import Video from 'react-native-video';

type EventDetailsRouteProp = RouteProp<RootStackParamList, 'EventDetails'>;

const EventDetails = () => {
  const route = useRoute<EventDetailsRouteProp>();
  const { postId } = route.params;
  const navigation = useNavigation<NavigationProps<'EventDetails'>>();
  const [isAttending, setIsAttending] = useState(false);
  const [currentUser] = useAtom(sessionStore);
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);

  const { data: postData, isLoading: isPostLoading, refetch: postDataRefetch } = useFetchPost(postId);
  const post = postData?.results?.post;

  const { mutate: attendEvent, isPending: isAttendPending } = useAttendEvent();

  const handlePresentModalPress = useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  if (isPostLoading) {
    return <ScreenLoading />;
  }

  if (!post) {
    return null;
  }

  const handleAttendPress = () => {
    attendEvent(post._id, {
      onSuccess: () => {
        setIsAttending(true);
        postDataRefetch();
      },
      onError: (error: any) => {
        console.error('Error attending event:', error);
      },
    });
  };

  const isAlreadyAttending = (currentUser && post.attendees?.some((attendee: User) => attendee._id === currentUser._id)) || isAttending;

  const noSeatsAvailable = post.availableSeats && post.availableSeats <= (post?.attendees?.length || 0);

  const hasEventStarted = (): boolean => {
    if (!post.startDate || !post.startTime) return false;

    try {
      // Example inputs:
      // startDate = "2025-11-02T23:00:00.000Z"
      // startTime = "02:00 pm"

      // Parse the date part (in UTC)
      const eventDate = new Date(post.startDate);

      // Extract local date (ignoring time)
      // const localDateStr = eventDate.toISOString().split('T')[0]; // "2025-11-02"

      // Get local date string (yyyy-MM-dd) properly
      const localYear = eventDate.getFullYear();
      const localMonth = String(eventDate.getMonth() + 1).padStart(2, '0');
      const localDay = String(eventDate.getDate()).padStart(2, '0');
      const localDateStr = `${localYear}-${localMonth}-${localDay}`;

      // Combine date + time into one local datetime string
      const dateTimeStr = `${localDateStr} ${post.startTime}`;

      // Parse the combined datetime (local time)
      const eventDateTime = parse(dateTimeStr, 'yyyy-MM-dd hh:mm a', new Date());

      // Compare to current time
      return isBefore(eventDateTime, new Date());
    } catch (err) {
      console.error('Error parsing event date/time:', err);
      return false;
    }
  };

  const eventHasStarted = hasEventStarted();

  const getButtonState = () => {
    if (isAlreadyAttending) {
      return {
        title: 'Already attended',
        disabled: true,
        loading: false,
      };
    }
    if (eventHasStarted) {
      return {
        title: 'Event started',
        disabled: true,
        loading: false,
      };
    }

    if (noSeatsAvailable) {
      return {
        title: 'No seats available',
        disabled: true,
        loading: false,
      };
    }

    return {
      title: 'Attend',
      disabled: false,
      loading: isAttendPending,
    };
  };

  const buttonState = getButtonState();

  const hasVideo = (urls: string[] | undefined) => Array.isArray(urls) && urls.some(url => /\.(mp4|mov)$/i.test(url));

  const postHasVideo = hasVideo(post?.mediaUrls);

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
      <HeaderNavigation title="Event details" />

      <ScrollView style={Layout.safePadding}>
        <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} colors={[COLORS.pink, COLORS.peach]} style={styles.imageContainer}>
          {postHasVideo ? (
            <Video
              source={post.mediaUrls && post.mediaUrls.length > 0 ? { uri: post.mediaUrls[0] } : postPlaceholder}
              style={styles.image}
              resizeMode={post.mediaUrls && post.mediaUrls.length > 0 ? 'contain' : 'cover'}
              paused={false}
              muted={false}
              repeat={true}
              controls={true}
            />
          ) : (
            <Image
              source={post.mediaUrls && post.mediaUrls.length > 0 ? { uri: post.mediaUrls[0] } : postPlaceholder}
              style={styles.image}
              resizeMode={post.mediaUrls && post.mediaUrls.length > 0 ? 'contain' : 'cover'}
            />
          )}
        </LinearGradient>

        <CustomText style={styles.title}>{post.title}</CustomText>

        <PostEventInfo post={post} />

        <View style={styles.separator} />

        <View>
          <CustomText style={styles.subtitle}>Description</CustomText>
          <CustomText style={styles.description}>{post.content}</CustomText>
        </View>

        <View style={styles.separator} />

        <View>
          <CustomText style={styles.subtitle}>Organizer</CustomText>
          <View style={styles.organizerContainer}>
            <Image source={{ uri: post?.author?.avatarUrl }} style={styles.organizerLogo} resizeMode="cover" />
            <TouchableOpacity
              style={styles.attendeesContainer}
              onPress={() => {
                if (post.attendees && post.attendees.length > 0) {
                  handlePresentModalPress();
                }
              }}
              activeOpacity={post.attendees && post.attendees.length > 0 ? 0.7 : 1}>
              {post.attendees && post.attendees.length > 0 && (
                <View style={styles.attendeesAvatars}>
                  {post.attendees.slice(0, 3).map((attendee: User, index: number) => (
                    <Image
                      key={attendee._id || index}
                      source={attendee.avatarUrl ? { uri: attendee.avatarUrl } : avatar}
                      style={[styles.attendeeAvatar, index > 0 && styles.overlappingAvatar]}
                    />
                  ))}
                </View>
              )}
              <CustomText style={styles.attendeesText}>{post?.attendees?.length || 0} attending</CustomText>
            </TouchableOpacity>
          </View>
        </View>

        <View style={[SPACES['mTop-16'], SPACES['mBottom-16']]}>
          <Button onPress={handleAttendPress} title={buttonState.title} disabled={buttonState.disabled} loading={buttonState.loading} />
        </View>
      </ScrollView>

      <BottomActionModal actionTitle={`Attendees (${post?.attendees?.length || 0})`} ref={bottomSheetModalRef}>
        <UserListModal users={post?.attendees || []} navigation={navigation} />
      </BottomActionModal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  imageContainer: {
    width: '100%',
    height: 300,
    borderRadius: 12,
    marginBottom: 16,
  },
  image: {
    width: '100%',
    height: 300,
  },
  separator: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.lightGray,
    marginTop: 12,
    marginBottom: 12,
  },
  title: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 18,
    color: COLORS.textBlack,
    marginBottom: 16,
  },
  subtitle: {
    fontFamily: 'PlusJakartaSans-SemiBold',
    fontSize: 14,
    color: COLORS.textBlack,
    marginBottom: 8,
  },
  description: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: COLORS.textBlack,
    lineHeight: 20,
  },
  organizerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  organizerLogo: {
    borderRadius: 100,
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    backgroundColor: COLORS.lightGray,
  },
  attendeesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  attendeesAvatars: {
    flexDirection: 'row',
    marginRight: 12,
  },
  attendeeAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  overlappingAvatar: {
    marginLeft: -8,
  },
  attendeesText: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: COLORS.textBlack,
  },
});

export default EventDetails;
