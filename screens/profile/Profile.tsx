import { Image, Modal, Platform, StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Layout } from '../../styles';
import { ActionButton, BottomActionModal, CustomText, EmptyState, Experience, Header, PostCard, TabSwitch } from '../../components';
import { useDeletePost } from '../../hooks';
import LinearGradient from 'react-native-linear-gradient';
import avatar from '../../assets/images/avatar.png';
import { COLORS, SPACES } from '../../styles/Theme';
import { useCallback, useRef, useState } from 'react';
import add from '../../assets/images/add.png';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import ScreenLoading from '../ScreenLoading';
import { FlashList } from '@shopify/flash-list';
import { NavigationProps } from '../../types/navigationTypes';
import { Experience as ExperienceType } from '../../models/experience.model';
import { useFetchExperiences } from '../../hooks/profile/useFetchExperiences.ts';
import { useFetchUserPost } from '../../hooks/profile/useFetchUserPost.ts';
import { useFetchUserDetails } from '../../hooks/profile/useFetchUserDetails.ts';
import { Post } from '../../models';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useAtomValue } from 'jotai';
import { sessionStore } from '../../store/SessionStore.ts';
import { mapUserProfile } from './mappers/mapUserProfile.ts';

const PhotoModal = ({ isVisible, onPress, userImage }: { isVisible: boolean; onPress: (value: boolean) => void; userImage: string }) => (
  <Modal animationType="fade" transparent={true} visible={isVisible}>
    <TouchableOpacity style={styles.photoModalContainer} onPress={() => onPress(false)}>
      <Image source={userImage ? { uri: userImage } : avatar} resizeMethod="resize" resizeMode="cover" style={styles.photoModalImage} />
    </TouchableOpacity>
  </Modal>
);

type ListItem = ExperienceType | Post;

const Profile = () => {
  const userSession = useAtomValue(sessionStore);
  const [selectedTab, setSelectedTab] = useState<string>('Activity');
  const [isPhotoModalVisible, setIsPhotoModalVisible] = useState<boolean>(false);
  const [post, setPost] = useState<Post>();

  const navigation = useNavigation<NavigationProps<'AddExperience'>>();
  const {
    data: userDetails,
    isPending: isUserDetailsPending,
    isFetching: isUserDetailsFetching,
    refetch: refetchUserDetails,
  } = useFetchUserDetails(userSession?._id as string);
  const user = mapUserProfile(userDetails);
  const {
    data: userPosts,
    isPending: isUserPostsPending,
    isFetching: isUserPostsFetching,
    refetch: refetchUserPosts,
  } = useFetchUserPost(userSession?._id as string);
  const {
    data: experiences,
    isPending: isExperiencesPending,
    isFetching: isExperiencesFetching,
    refetch: refetchExperiences,
  } = useFetchExperiences(userSession?._id as string);

  const bottomSheetModalRef = useRef<BottomSheetModal>(null);
  const bottomSheetDeleteModalRef = useRef<BottomSheetModal>(null);

  const { mutate: deletePost } = useDeletePost();

  useFocusEffect(
    useCallback(() => {
      refetchUserDetails();
      refetchUserPosts();
      refetchExperiences();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
  );

  const handleTabSwitch = (value: string) => {
    setSelectedTab(value);
  };

  const handlePresentModalPress = useCallback((item: Post) => {
    bottomSheetModalRef.current?.present();
    setPost(item);
  }, []);

  const handleDismissModalPress = useCallback(() => {
    bottomSheetModalRef.current?.dismiss();
  }, []);

  const handleEditPost = () => {
    if (post) {
      switch (post.type) {
        case 'post':
          navigation.navigate('EditPost', { postId: post._id });
          break;
        case 'event':
          navigation.navigate('EditEvent', { postId: post._id });
          break;
        default:
          break;
      }
      bottomSheetModalRef.current?.dismiss();
    }
  };

  // const handleEditEvent = useCallback(() => {
  //   navigation.navigate('EditEvent', { postId });
  //   bottomSheetModalRef.current?.dismiss();
  // }, [])

  const openDeleteModal = useCallback(() => {
    bottomSheetModalRef.current?.dismiss();
    bottomSheetDeleteModalRef.current?.present();
  }, []);

  const handleDeletePost = useCallback(() => {
    if (post) {
      deletePost(post._id, {
        onSuccess: () => {
          refetchUserPosts();
          bottomSheetDeleteModalRef.current?.dismiss();
        },
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [post]);

  const handleDismissDeleteModal = useCallback(() => {
    bottomSheetDeleteModalRef.current?.dismiss();
  }, []);

  const handlePostDetails = (item: any) => {
    switch (item.type) {
      case 'post':
        navigation.navigate('PostDetails', { postId: item.repost ? item.repost._id : item._id });
        break;
      case 'event':
        navigation.navigate('EventDetails', { postId: item.repost ? item.repost._id : item._id });
        break;
      default:
        break;
    }
  };

  const getUserRoleAndCompany = () => {
    if (!user) return;

    const { industryRoles, companyName } = user;

    if (industryRoles && companyName) return `${industryRoles.join(', ')} at ${companyName}`;
    if (industryRoles) return industryRoles.join(', ');
    if (companyName) return companyName;
  };

  if (
    isUserDetailsPending ||
    isUserDetailsFetching ||
    isUserPostsPending ||
    isUserPostsFetching ||
    isExperiencesPending ||
    isExperiencesFetching
  ) {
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
    <>
      <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
        <Header title="My Profile" />

        <PhotoModal isVisible={isPhotoModalVisible} onPress={setIsPhotoModalVisible} userImage={user?.avatarUrl} />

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
                      <Image source={user?.avatarUrl ? { uri: user?.avatarUrl } : avatar} style={styles.image} />
                    </View>
                  </LinearGradient>
                </TouchableOpacity>
              </View>

              <View style={[styles.centered, styles.info]}>
                <CustomText style={styles.name}>{user?.name}</CustomText>
                {user?.locationName && <CustomText style={styles.location}>{user?.locationName}</CustomText>}
                {(user?.industry || user?.industryRoles?.length > 0) && (
                  <View style={SPACES['mTop-24']}>
                    {user?.industry && <CustomText style={styles.role}>{user?.industry}</CustomText>}
                    {(user?.industryRoles?.length > 0 || user?.companyName) && (
                      <CustomText style={styles.role}>{getUserRoleAndCompany()}</CustomText>
                    )}
                  </View>
                )}
              </View>

              {user?.bio && (
                <View style={styles.section}>
                  <CustomText style={styles.sectionTitle}>About</CustomText>
                  <CustomText style={styles.sectionText}>{user?.bio}</CustomText>
                </View>
              )}

              <TabSwitch tab1="Activity" tab2="Experiences" selected={selectedTab} onPress={handleTabSwitch} />

              {selectedTab === 'Experiences' && (
                <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('AddExperience')}>
                  <CustomText style={styles.addBtnText}>Add new</CustomText>
                  <Image source={add} style={styles.addBtnIcon} />
                </TouchableOpacity>
              )}
            </>
          }
          data={selectedTab === 'Activity' ? userPosts?.results : experiences?.results}
          renderItem={({ item }: { item: ListItem }) => {
            if (selectedTab === 'Activity') {
              return (
                <PostCard
                  onPress={() => handlePostDetails(item as Post)}
                  onPressMore={() => handlePresentModalPress(item as Post)}
                  post={item as Post}
                />
              );
            } else {
              return <Experience experience={item as ExperienceType} />;
            }
          }}
          keyExtractor={(item: ListItem) => item._id}
          ListEmptyComponent={
            selectedTab === 'Activity' ? (
              <EmptyState title="No activity yet. Start sharing your thoughts and experiences!" />
            ) : (
              <EmptyState title="No experiences yet. Add your first experience to showcase your journey!" />
            )
          }
        />
      </SafeAreaView>

      <BottomActionModal ref={bottomSheetModalRef}>
        {!post?.repost && <ActionButton title={`Edit ${post?.type}`} onPress={handleEditPost} />}
        <ActionButton title={`Delete ${post?.type}`} btnDelete onPress={openDeleteModal} />
        <ActionButton type="outline" title="Cancel" onPress={handleDismissModalPress} />
      </BottomActionModal>

      <BottomActionModal
        ref={bottomSheetDeleteModalRef}
        actionTitle={`Delete ${post?.type}`}
        actionSubtitle={`Are you sure you want to permanently delete your ${post?.type}? This action cannot be undone.`}>
        <ActionButton title="Delete" btnDelete onPress={handleDeletePost} />
        <ActionButton type="outline" title="Cancel" onPress={handleDismissDeleteModal} />
      </BottomActionModal>
    </>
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
    borderRadius: 120,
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
    color: COLORS.textBlack,
    marginRight: 8,
  },
  addBtnIcon: {
    width: 16,
    height: 16,
    ...Platform.select({
      android: {
        marginBottom: -4,
      },
    }),
  },
});

export default Profile;
