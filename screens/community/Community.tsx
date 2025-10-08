import { useCallback, useState } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FlashList } from '@shopify/flash-list';

import { useFetchUsers } from '../../hooks/community/useFetchUsers';

import { User } from '../../models';

import { EmptyState, FormInput, Header } from '../../components';
import { Layout } from '../../styles';
import UserCard from '../../components/UserCard';
import ScreenLoading from '../ScreenLoading';
import { useFocusEffect } from '@react-navigation/native';

const Community = () => {
  const [search, setSearch] = useState('');
  const { data, isPending, isFetching, refetch } = useFetchUsers(search);

  useFocusEffect(
    useCallback(() => {
      refetch();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
  );

  if (isPending || isFetching) {
    return (
      <SafeAreaView style={Layout.flex}>
        <Header title="Community" />

        <View style={Layout.safePaddingHorizontal}>
          <FormInput
            placeholder="Search People..."
            value={search}
            onChangeText={searchText => setSearch(searchText)}
            icon={!search ? 'Search' : 'Close'}
            onIconPress={() => setSearch('')}
          />
        </View>

        <View style={Layout.flex}>
          <ScreenLoading />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
      <Header title="Community" />

      <View style={Layout.safePaddingHorizontal}>
        <FormInput
          placeholder="Search People..."
          value={search}
          onChangeText={searchText => setSearch(searchText)}
          icon={!search ? 'Search' : 'Close'}
          onIconPress={() => setSearch('')}
        />
      </View>

      <FlashList<User>
        contentContainerStyle={Layout.safePaddingHorizontal}
        data={data?.results || []}
        renderItem={({ item }) => <UserCard user={item as User} />}
        keyExtractor={item => item._id as string}
        ListEmptyComponent={<EmptyState title="No community yet." />}
      />
    </SafeAreaView>
  );
};

export default Community;
