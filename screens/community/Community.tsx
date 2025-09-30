import { useState } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FlashList } from '@shopify/flash-list';

import { useFetchUsers } from '../../hooks/community/useFetchUsers';

import { User } from '../../models';

import { FormInput, Header } from '../../components';
import { Layout } from '../../styles';
import UserCard from '../../components/UserCard';

const Community = () => {
  const [search, setSearch] = useState('');
  const { data: users } = useFetchUsers(search);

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
        data={users?.results || []}
        renderItem={({ item }) => <UserCard user={item as User} />}
        keyExtractor={item => item._id as string}
      />
    </SafeAreaView>
  );
};

export default Community;
