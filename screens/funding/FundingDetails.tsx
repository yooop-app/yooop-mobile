import { View, ScrollView, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CustomText, HeaderNavigation } from '../../components';
import { Layout } from '../../styles';
import { COLORS, SPACES } from '../../styles/Theme';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../../types/navigationTypes';
import { getTimeAgo, Utils } from '../../utils';
import jobIcon from '../../assets/images/job_icon.png';

type FundingDetailsRouteProp = RouteProp<RootStackParamList, 'FundingDetails'>;

const FundingDetails = () => {
  const route = useRoute<FundingDetailsRouteProp>();
  const { post } = route.params;

  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={Layout.flex}>
      <HeaderNavigation title="Funding details" />

      <ScrollView style={Layout.safePadding}>
        <View style={[Layout.row, Layout.alignStart, Layout.justifyBetween, SPACES['mBottom-16']]}>
          <View style={[Layout.row, Layout.alignCenter]}>
            <Image source={post.logoUrl ? { uri: post.logoUrl } : jobIcon} style={styles.image} resizeMode="contain" />

            <View style={SPACES['mLeft-12']}>
              <CustomText style={styles.name}>{post.companyName}</CustomText>
              <CustomText style={styles.timestamp}>{getTimeAgo(post.createdAt)}</CustomText>
            </View>
          </View>
        </View>
        <CustomText style={styles.name}>{post.title}</CustomText>
        <View style={styles.contentSection}>
          <CustomText style={styles.content}>{post.content}</CustomText>
          {post.urls && post.urls.length > 0 && (
            <TouchableOpacity style={SPACES['mTop-8']} onPress={() => Utils.openLink(post.urls![0])}>
              <CustomText style={styles.url}>{post.urls[0]}</CustomText>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  image: {
    borderRadius: 8,
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.lightGray,
    backgroundColor: COLORS.white,
  },
  name: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: COLORS.textBlack,
    marginBottom: 4,
  },
  timestamp: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 12,
    color: COLORS.midGray,
  },
  contentSection: {
    marginVertical: 24,
  },
  contentTitle: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 14,
    color: COLORS.textBlack,
    marginBottom: 8,
  },
  content: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: COLORS.textBlack,
    lineHeight: 20,
  },
  url: {
    color: 'blue',
    textDecorationLine: 'underline',
  },
});

export default FundingDetails;
