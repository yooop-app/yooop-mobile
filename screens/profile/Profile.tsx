import { Image, Modal, StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Layout } from '../../styles';
import { CustomText, Experience, Header, PostCard, TabSwitch } from '../../components';
import { useFetchProfile } from '../../hooks';
import LinearGradient from 'react-native-linear-gradient';
import avatar from '../../assets/images/avatar.png';
import { COLORS, SPACES } from '../../styles/Theme';
import { useCallback, useState } from 'react';
import add from '../../assets/images/add.png';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { mapUserProfile } from './mappers';
import ScreenLoading from '../ScreenLoading';
import { FlashList } from '@shopify/flash-list';
import { NavigationProps } from '../../types/navigationTypes';
import { Experience as ExperienceType } from '../../models/experience.model';
import { useFetchExperiences } from '../../hooks/community/useFetchExperiences';
import { useFetchUserPost } from '../../hooks/community/useFetchUserPost';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../types/navigationTypes';
import { useFetchUserDetails } from '../../hooks/community/useFetchUserDetails';
import { Post, User } from '../../models';

const PhotoModal = ({ isVisible, onPress, userImage }: { isVisible: boolean; onPress: (value: boolean) => void; userImage: string }) => (
  <Modal animationType="fade" transparent={true} visible={isVisible}>
    <TouchableOpacity style={styles.photoModalContainer} onPress={() => onPress(false)}>
      <Image source={userImage ? { uri: userImage } : avatar} resizeMethod="resize" resizeMode="cover" style={styles.photoModalImage} />
    </TouchableOpacity>
  </Modal>
);

type ListItem = ExperienceType | Post;

const Profile = () => {
  const [selectedTab, setSelectedTab] = useState<string>('Activity');
  const [isPhotoModalVisible, setIsPhotoModalVisible] = useState<boolean>(false);
  const { data: profile, isPending: isProfilePending, isFetching: isProfileFetching, refetch: refetchProfile } = useFetchProfile();
  const user = mapUserProfile(profile);

  const navigation = useNavigation<NavigationProps<'AddExperience'>>();
  const { data: userDetails, isLoading: isUserDetailsLoading } = useFetchUserDetails(user?._id as string);
  const { data: experiences, isLoading: isExperiencesLoading, refetch: refetchExperiences } = useFetchExperiences(user?._id as string);
  const { data: userPosts, isLoading: isUserPostsLoading, refetch: refetchUserPosts } = useFetchUserPost(user?._id as string);

  console.log('EXPERIENCES >>>>>>', experiences);
  console.log('USER POSTS >>>>>>', userPosts);
  console.log('USER DETAILS >>>>>>', userDetails);

  useFocusEffect(
    useCallback(() => {
      refetchProfile();
      refetchExperiences();
      refetchUserPosts();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
  );

  const handleTabSwitch = (value: string) => {
    setSelectedTab(value);
  };

  if (isProfilePending || isProfileFetching) {
    return (
      <SafeAreaView style={Layout.flex}>
        <Header title="My Profile" />

        <View style={Layout.flex}>
          <ScreenLoading />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
      <Header title="My Profile" />

      <PhotoModal isVisible={isPhotoModalVisible} onPress={setIsPhotoModalVisible} userImage={userDetails?.results?.user?.avatarUrl} />

      <FlashList
        contentContainerStyle={Layout.safePadding}
        ListHeaderComponent={
          <>
            <View style={styles.centered}>
              <TouchableOpacity onPress={() => setIsPhotoModalVisible(true)}>
                <LinearGradient
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  colors={[COLORS.pink, COLORS.peach]}
                  style={styles.imageGradientContainer}>
                  <View style={styles.imageContainer}>
                    <Image
                      source={userDetails?.results?.user?.avatarUrl ? { uri: userDetails?.results?.user?.avatarUrl } : avatar}
                      style={styles.image}
                    />
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            </View>

            <View style={[styles.centered, styles.info]}>
              <CustomText style={styles.name}>{userDetails?.results?.user?.name}</CustomText>
              <CustomText style={styles.location}>{userDetails?.results?.user?.locationName}</CustomText>
              <View style={SPACES['mTop-24']}>
                <CustomText style={styles.role}>{userDetails?.results?.user?.industry}</CustomText>
                <CustomText style={styles.role}>{userDetails?.results?.user?.industryRole}</CustomText>
              </View>
            </View>

            <View style={styles.section}>
              <CustomText style={styles.sectionTitle}>About</CustomText>
              <CustomText style={styles.sectionText}>{userDetails?.results?.user?.bio}</CustomText>
            </View>

            <TabSwitch tab1="Activity" tab2="Experiences" selected={selectedTab} onPress={handleTabSwitch} />

            {selectedTab === 'Experiences' && (
              <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('AddExperience')}>
                <CustomText style={styles.addBtnText}>Add new</CustomText>
                <Image source={add} style={Layout.icon16} />
              </TouchableOpacity>
            )}
          </>
        }
        data={selectedTab === 'Activity' ? userPosts?.results : experiences?.results}
        renderItem={({ item }: { item: ListItem }) => {
          if (selectedTab === 'Activity') {
            return <PostCard post={item as Post} />;
          } else {
            return <Experience experience={item as ExperienceType} />;
          }
        }}
        keyExtractor={(item: ListItem) => item._id}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  imageGradientContainer: {
    borderRadius: 100,
    width: 132,
    height: 132,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageContainer: {
    width: 125,
    height: 125,
    backgroundColor: COLORS.white,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: 114,
    height: 114,
    borderRadius: 100,
  },
  photoModalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    alignItems: 'center',
  },
  photoModalImage: {
    width: 240,
    height: 240,
    borderRadius: 100,
    marginTop: '40%',
  },
  centered: {
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  info: {
    marginTop: 16,
    marginBottom: 52,
  },
  name: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 24,
    color: COLORS.black,
    textAlign: 'center',
  },
  location: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: COLORS.black,
    textAlign: 'center',
    marginTop: 4,
  },
  role: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 12,
    color: COLORS.black,
    textAlign: 'center',
  },
  section: {
    marginBottom: 34,
  },
  sectionTitle: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 14,
    color: COLORS.black,
    marginBottom: 4,
  },
  sectionText: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: COLORS.black,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginBottom: 16,
  },
  addBtnText: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: COLORS.darkGray,
    marginRight: 8,
  },
});

export default Profile;
