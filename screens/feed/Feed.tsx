import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChipGroup, Header, PostCard, EventCard, JobCard, FundingCard } from '../../components';
import { Layout } from '../../styles';
import { FlashList } from '@shopify/flash-list';
import { useCallback, useState } from 'react';
import { useFetchPosts } from '../../hooks/feed';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import ScreenLoading from '../ScreenLoading.tsx';
import CustomText from '../../components/CustomText';
import { Post } from '../../models';
import { Utils } from '../../utils';
import { NavigationProps } from '../../types/navigationTypes.ts';

const Feed = () => {
  const [selectedType, setSelectedType] = useState<string>('all');
  const {
    data: postData,
    isPending: isPostsPending,
    isFetching: isPostsFetching,
    refetch: refetchPosts,
  } = useFetchPosts(selectedType === 'all' ? undefined : { type: selectedType });
  const posts: Post[] = postData?.results || [];
  const navigation = useNavigation<NavigationProps<'Feed'>>();

  const renderItem = ({ item }: { item: Post }) => {
    const type = item.type || 'post';

    switch (type) {
      case 'post':
        return <PostCard onPress={() => navigation.navigate('PostDetails', { postId: item._id })} post={item} />;
      case 'event':
        return <EventCard post={item} />;
      case 'job':
        return <JobCard post={item} />;
      case 'funding':
        return <FundingCard post={item} />;
      default:
        return <PostCard onPress={() => navigation.navigate('PostDetails', { postId: item._id })} post={item} />;
    }
  };

  useFocusEffect(
    useCallback(() => {
      refetchPosts();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
  );

  if (isPostsPending || isPostsFetching) {
    return (
      <SafeAreaView style={Layout.flex}>
        <Header title="My Feed" />

        <View style={Layout.flex}>
          <ScreenLoading />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <>
      <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
        <Header title="My Feed" />
        <ChipGroup
          scrollable
          data={Utils.postTypes}
          itemKey="title"
          itemValue="value"
          selected={selectedType}
          onSelect={(value: any) => {
            setSelectedType(value);
          }}
        />
        <FlashList
          contentContainerStyle={Layout.safePadding}
          data={posts}
          renderItem={renderItem}
          ListEmptyComponent={
            <View style={[Layout.safePadding, Layout.alignCenter]}>
              <CustomText>No posts found</CustomText>
            </View>
          }
        />
      </SafeAreaView>
    </>
  );
};

export default Feed;
