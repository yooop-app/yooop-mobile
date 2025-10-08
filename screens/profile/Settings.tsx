import React, { useCallback, useRef } from 'react';
import { Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import arrowLeft from '../../assets/images/arrow_left.png';
import { JSX } from 'react';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SPACES } from '../../styles/Theme';
import { NavigationProps } from '../../types';
import { Layout } from '../../styles';
import { ActionButton, BottomActionModal, CustomText, HeaderNavigation } from '../../components';
import { useSetAtom } from 'jotai';
import { sessionStore } from '../../store';
import { useLogout } from '../../hooks';
import logoutImage from '../../assets/images/logout.png';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

const Settings = (): JSX.Element => {
  const navigation = useNavigation<NavigationProps<'Settings'>>();
  const setSession = useSetAtom(sessionStore);
  const logout = useLogout(setSession);

  const bottomSheetModalRef = useRef<BottomSheetModal>(null);

  const handlePresentModalPress = useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  const handleDismissModalPress = useCallback(() => {
    bottomSheetModalRef.current?.dismiss();
  }, []);

  return (
    <>
      <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
        <HeaderNavigation title="Settings" />

        <ScrollView contentContainerStyle={[Layout.flex, styles.pageOffset]}>
          <View style={[Layout.flex, Layout.safePadding]}>
            <View style={[Layout.flex, Layout.justifyBetween]}>
              <View>
                <TouchableOpacity style={[styles.btn, Layout.justifyBetween]} onPress={() => navigation.navigate('EditProfile')}>
                  <CustomText style={styles.btnText}>Edit Profile</CustomText>
                  <Image source={arrowLeft} style={styles.icon} />
                </TouchableOpacity>

                <TouchableOpacity style={[styles.btn, Layout.justifyBetween]} onPress={() => navigation.navigate('ChangePassword')}>
                  <CustomText style={styles.btnText}>Change Password</CustomText>
                  <Image source={arrowLeft} style={styles.icon} />
                </TouchableOpacity>
              </View>

              <TouchableOpacity style={[styles.btn, Layout.justifyCenter]} onPress={handlePresentModalPress}>
                <Image source={logoutImage} style={Layout.icon24} />
                <CustomText style={[styles.btnText, SPACES['mLeft-16']]}>Log out</CustomText>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
      <BottomActionModal ref={bottomSheetModalRef} actionTitle="Log out" actionSubtitle="Are you sure you want to log out?">
        <ActionButton title="Yes" onPress={logout} />
        <ActionButton type="outline" title="Cancel" onPress={handleDismissModalPress} />
      </BottomActionModal>
    </>
  );
};

const styles = StyleSheet.create({
  btn: {
    height: 48,
    flexDirection: 'row',
    alignItems: 'center',
  },
  btnText: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 16,
    color: COLORS.textBlack,
  },
  btnRed: {
    color: COLORS.warning,
  },
  icon: {
    width: 24,
    height: 24,
    transform: [{ rotate: '180deg' }],
  },
  separator: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.lightGray,
    marginTop: 12,
    marginBottom: 12,
  },
  pageOffset: {
    paddingBottom: 20,
  },
});

export default Settings;
