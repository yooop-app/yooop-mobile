import { View, ScrollView, Image, StyleSheet } from "react-native";
import React from 'react';
import CustomText from './CustomText';
import emptyState from '../assets/images/empty_state.png';
import emptyStateLogo from '../assets/images/empty_state_logo.png';
import { Layout } from '../styles';
import { COLORS } from "../styles/Theme";

interface EmptyStateProps {
  title: string
}

const EmptyState = ({ title }: EmptyStateProps) => (
  <View style={[styles.container, Layout.safePadding]}> 
    <Image source={emptyState} style={styles.image} resizeMode="contain" />
    <Image source={emptyStateLogo} style={styles.logo} resizeMode="contain" />
    <CustomText style={styles.title}>{title}</CustomText>
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: 200,
    height: 100,
    marginBottom: 24,
  },
  logo: {
    width: 160,
    height: 32, 
    marginBottom: 16,
  },
  title: {
    fontSize: 16,
    fontFamily: 'PlusJakartaSans-Regular',
    color: COLORS.midGray,
    textAlign: 'center',
  },
});

export default EmptyState;
