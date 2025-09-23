import { View, ScrollView, Image, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  CustomText,
  HeaderNavigation,
  Button,
  PostEventInfo,
  UserListModal,
  BottomActionModal
} from '../../components';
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

type EventDetailsRouteProp = RouteProp<RootStackParamList, 'EventDetails'>;

const EventDetails = () => {
  const route = useRoute<EventDetailsRouteProp>();
  const { postId } = route.params;
  const navigation = useNavigation<NavigationProps<'EventDetails'>>();
  const [isAttending, setIsAttending] = useState(false);
  const [showAttendeesModal, setShowAttendeesModal] = useState(false);
  const [currentUser] = useAtom(sessionStore);
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);

  // Fetch post data using the new hook
  const { data: postData, isLoading: isPostLoading, error: postError } = useFetchPost(postId);
  const post = postData?.results?.post;

  const { mutate: attendEvent, isPending: isAttendingLoading } = useAttendEvent();

  // Show loading screen while fetching post data
  if (isPostLoading) {
    return <ScreenLoading/>;
  }

  // Show error state if post fetch failed
  if (postError || !post) {
    return (
      <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
        <HeaderNavigation title="Event details"/>
        <View style={[Layout.flex, Layout.centered, SPACES['p-20']]}>
          <CustomText style={styles.errorText}>
            Failed to load event details. Please try again.
          </CustomText>
          <CustomText style={[styles.errorText, { marginTop: 10, fontSize: 12 }]}>
            Post ID: {postId}
          </CustomText>
          {postError && (
            <CustomText style={[styles.errorText, { marginTop: 10, fontSize: 12 }]}>
              Error: {postError.message}
            </CustomText>
          )}
        </View>
      </SafeAreaView>
    );
  }

  const handleAttendPress = () => {
    attendEvent(post._id, {
      onSuccess: () => {
        setIsAttending(true);
        console.log('Successfully attended event');
      },
      onError: (error: any) => {
        console.error('Error attending event:', error);
      }
    });
  };

  const isAlreadyAttending = currentUser && post.attendees?.some((attendee: User) =>
    attendee._id === currentUser._id
  ) || isAttending;

  const noSeatsAvailable = post.availableSeats && post.availableSeats <= (post?.attendees?.length || 0);

  const isEventStarted = () => {
    if (!post.startDate || !post.startTime) return false;

    try {
      // Parse the startDate (which is already a full ISO string)
      const baseDate = new Date(post.startDate);

      // Extract just the date part (YYYY-MM-DD)
      const dateOnly = baseDate.toISOString().split('T')[0];

      // Convert 12-hour time to 24-hour format
      const convertTo24Hour = (time12h: string) => {
        const [time, modifier] = time12h.split(' ');
        let [hours, minutes] = time.split(':');

        if (hours === '12') {
          hours = '00';
        }

        if (modifier === 'PM') {
          hours = (parseInt(hours, 10) + 12).toString();
        }

        return `${hours.padStart(2, '0')}:${minutes}`;
      };

      const time24h = convertTo24Hour(post.startTime);
      const eventDateTime = new Date(`${dateOnly}T${time24h}:00`);
      const currentDateTime = new Date();

      return !isNaN(eventDateTime.getTime()) && currentDateTime >= eventDateTime;
    } catch (error) {
      console.error('Error parsing event date/time:', error);
      return false;
    }
  };

  const eventHasStarted = isEventStarted();

  const getButtonState = () => {
    if (isAlreadyAttending) {
      return {
        title: "Already attended",
        disabled: true,
        loading: false
      };
    }
    if (eventHasStarted) {
      return {
        title: "Event started",
        disabled: true,
        loading: false
      };
    }

    if (noSeatsAvailable) {
      return {
        title: "No seats available",
        disabled: true,
        loading: false
      };
    }

    return {
      title: "Attend",
      disabled: isAttendingLoading,
      loading: isAttendingLoading
    };
  };

  const buttonState = getButtonState();

  const handlePresentModalPress = useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
      <HeaderNavigation title="Event details"/>

      <ScrollView style={Layout.safePadding}>
        {post.mediaUrls && post.mediaUrls.length > 0 ? (
          <Image
            source={{ uri: post.mediaUrls[0] }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.image}></View>
        )}

        <CustomText style={styles.title}>{post.title}</CustomText>

        <PostEventInfo post={post}/>

        <View style={styles.separator}/>

        <View>
          <CustomText style={styles.subtitle}>Description</CustomText>
          <CustomText style={styles.description}>{post.content}</CustomText>
        </View>

        <View style={styles.separator}/>

        <View>
          <CustomText style={styles.subtitle}>Organizer</CustomText>
          <View style={styles.organizerContainer}>
            <Image
              source={post?.isPostByAdmin ? { uri: post?.adminAuthor?.avatarUrl } : { uri: post?.author?.avatarUrl }}
              style={styles.organizerLogo}
              resizeMode="cover"
            />
            <TouchableOpacity
              style={styles.attendeesContainer}
              onPress={() => {
                if (post.attendees && post.attendees.length > 0) {
                  handlePresentModalPress()
                }
              }}
              activeOpacity={post.attendees && post.attendees.length > 0 ? 0.7 : 1}
            >
              {post.attendees && post.attendees.length > 0 && (
                <View style={styles.attendeesAvatars}>
                  {post.attendees.slice(0, 3).map((attendee: User, index: number) => (
                    <Image
                      key={attendee._id || index}
                      source={attendee.avatarUrl ? { uri: attendee.avatarUrl } : avatar}
                      style={[
                        styles.attendeeAvatar,
                        index > 0 && styles.overlappingAvatar
                      ]}
                    />
                  ))}
                </View>
              )}
              <CustomText style={styles.attendeesText}>
                {post?.attendees?.length || 0} attending
              </CustomText>
            </TouchableOpacity>
          </View>
        </View>

        <View style={[SPACES['mTop-16'], SPACES['mBottom-16']]}>
          <Button
            onPress={handleAttendPress}
            title={buttonState.title}
            disabled={buttonState.disabled}
            loading={buttonState.loading}
          />
        </View>
      </ScrollView>

      <BottomActionModal actionTitle={`Attendees (${post?.attendees?.length || 0})`} ref={bottomSheetModalRef}>
        <UserListModal
          users={post?.attendees || []}
          navigation={navigation}
        />
      </BottomActionModal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: 200,
    backgroundColor: COLORS.lightGray,
    borderRadius: 12,
    marginBottom: 16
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
  errorText: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 16,
    color: COLORS.textBlack,
    textAlign: 'center',
  },
});

export default EventDetails;
