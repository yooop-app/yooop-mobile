import { ScrollView, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Layout } from '../../styles';
import { CustomText, Header } from '../../components';
import { useLogout } from '../../hooks';
import { useSetAtom } from 'jotai';
import { sessionStore } from '../../store';

const Profile = () => {
  const setSession = useSetAtom(sessionStore);
  const logout = useLogout(setSession);

  const handleLogout = () => {
    logout();
  };

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
      <Header title="My Profile" />

      <ScrollView contentContainerStyle={Layout.flexGrow}>
        <View style={Layout.safePadding}>
          <TouchableOpacity onPress={handleLogout}>
            <CustomText>Log out</CustomText>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;
