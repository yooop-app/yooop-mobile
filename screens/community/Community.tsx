import { SafeAreaView } from 'react-native-safe-area-context';
import { CustomText, FormInput, Header, PostCard } from '../../components';
import { Layout } from '../../styles';
import { View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { useState } from 'react';
import { useFetchUsers } from '../../hooks/community/useFetchUsers';
import UserCard from '../../components/UserCard';
import { User } from '../../models';

const Community = () => {
  const [search, setSearch] = useState('');
  const { data: users } = useFetchUsers(search);

  console.log(users);
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
      <Header title="Community" />

      <View style={Layout.safePaddingHorizontal}>
        <KeyboardAwareScrollView>
          <View style={Layout.flex}>
            <FormInput
              placeholder="Search People..."
              value={search}
              onChangeText={searchText => setSearch(searchText)}
              icon={!search ? 'Search' : 'Close'}
              onIconPress={() => setSearch('')}
            />
          </View>
        </KeyboardAwareScrollView>
      </View>

      <FlashList
        contentContainerStyle={Layout.safePadding}
        data={users?.results || []}
        renderItem={({ item }) => <UserCard user={item as User} />}
      />
    </SafeAreaView>
  );
};

export default Community;
