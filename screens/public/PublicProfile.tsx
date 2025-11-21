import { useState } from 'react';
import { useRoute } from '@react-navigation/native';
import { Image, Modal, StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list';

import { useFetchUserDetails, useFetchExperiences, useFetchUserPost } from '../../hooks/profile/';

import { Layout } from '../../styles';
import { CustomText, EmptyState, Experience, PostCard, TabSwitch } from '../../components';
import { COLORS, SPACES } from '../../styles/Theme';
import { RootStackParamList } from '../../types/navigationTypes';
import { NavigationProps } from '../../types';
import ScreenLoading from '../ScreenLoading';

import avatar from '../../assets/images/avatar.png';
import arrowLeft from '../../assets/images/arrow_left.png';

import { Experience as ExperienceType } from '../../models/experience.model';
import { Post } from '../../models';
import { mapUserProfile } from '../profile/mappers';

const PhotoModal = ({ isVisible, onPress, userImage }: { isVisible: boolean; onPress: (value: boolean) => void; userImage: string }) => (
  <Modal animationType="fade" transparent={true} visible={isVisible}>
    <TouchableOpacity style={styles.photoModalContainer} onPress={() => onPress(false)}>
      <Image source={userImage ? { uri: userImage } : avatar} resizeMethod="resize" resizeMode="cover" style={styles.photoModalImage} />
    </TouchableOpacity>
  </Modal>
);

type PublicProfileRouteProp = RouteProp<RootStackParamList, 'PublicProfile'>;

type ListItem = ExperienceType | Post;

const PublicProfile = () => {
  const route = useRoute<PublicProfileRouteProp>();
  const [selectedTab, setSelectedTab] = useState<string>('Activity');
  const [isPhotoModalVisible, setIsPhotoModalVisible] = useState<boolean>(false);
  const userId = route.params.user;
  const navigation = useNavigation<NavigationProps<'PublicProfile'>>();
  const { data: userDetails, isLoading: isUserDetailsLoading } = useFetchUserDetails(userId as string);
  const { data: experiences, isLoading: isExperiencesLoading } = useFetchExperiences(userId as string);
  const { data: userPosts, isLoading: isUserPostsLoading } = useFetchUserPost(userId as string);

  const user = mapUserProfile(userDetails);

  const handleTabSwitch = (value: string) => {
    setSelectedTab(value);
  };

  const getUserRoleAndCompany = () => {
    if (!user) return;

    const { industryRoles, companyName } = user;

    if (industryRoles && companyName) return `${industryRoles.join(', ')} at ${companyName}`;
    if (industryRoles) return industryRoles.join(', ');
    if (companyName) return companyName;
  };

  if (isUserDetailsLoading || isExperiencesLoading || isUserPostsLoading) {
    return (
      <SafeAreaView style={Layout.flex}>
        <ScreenLoading />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
      <PhotoModal isVisible={isPhotoModalVisible} onPress={setIsPhotoModalVisible} userImage={user?.avatarUrl} />

      <View style={Layout.safePadding}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={arrowLeft} style={Layout.icon24} />
        </TouchableOpacity>
      </View>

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

              {/* {(user?.industry || user?.industryRole) && (
                <View style={SPACES['mTop-24']}>
                  {user?.industry && (
                    <CustomText style={styles.role}>{user?.industry}</CustomText>
                  )}
                  {user?.industryRole && (
                    <CustomText style={styles.role}>{user?.industryRole}</CustomText>
                  )}
                </View>
              )} */}
            </View>

            {user?.bio && (
              <View style={styles.section}>
                <CustomText style={styles.sectionTitle}>About</CustomText>
                <CustomText style={styles.sectionText}>{user?.bio}</CustomText>
              </View>
            )}

            <TabSwitch tab1="Activity" tab2="Experiences" selected={selectedTab} onPress={handleTabSwitch} />
          </>
        }
        data={selectedTab === 'Activity' ? userPosts?.results : experiences?.results}
        renderItem={({ item }: { item: ListItem }) => {
          if (selectedTab === 'Activity') {
            return (
              <PostCard
                onPress={() => navigation.navigate('PostDetails', { postId: item.repost ? item.repost._id : item._id })}
                post={item as Post}
              />
            );
          } else {
            return <Experience experience={item as ExperienceType} />;
          }
        }}
        keyExtractor={(item: ListItem) => item._id}
        ListEmptyComponent={
          selectedTab === 'Activity' ? <EmptyState title="No activity yet." /> : <EmptyState title="No experiences yet." />
        }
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
    color: COLORS.darkGray,
    marginRight: 8,
  },
});

export default PublicProfile;
