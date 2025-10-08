import { Platform, StyleSheet, View } from 'react-native';
import CustomText from '../CustomText';
import { COLORS } from '../../styles/Theme';
import LinearGradient from 'react-native-linear-gradient';

const categoryColors: Record<string, { color1: string; color2: string }> = {
  post: { color1: '#CFA6FC', color2: '#FEC2B3' },
  event: { color1: '#7DD7E6', color2: '#89E5DA' },
  hostedEvent: { color1: '#234F82', color2: '#40C5E9' },
  job: { color1: '#6FDB59', color2: '#5FB295' },
  funding: { color1: '#8887C7', color2: '#8AC4D4' },
  // Add more categories as needed
  default: { color1: '#ccc', color2: '#888' }, // fallback colors
};

const PostTag = ({ category }: { category: string }) => {
  const { color1, color2 } = categoryColors[category] || categoryColors.default;

  const getTagCategory = () => {
    switch (category) {
      case 'post':
        return 'Post';
      case 'event':
        return 'Event';
      case 'hostedEvent':
        return 'Hosted event';
      case 'job':
        return 'Jobs';
      case 'funding':
        return 'Funding';
      default:
        return 'Unknown';
    }
  };

  return (
    <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={[color1, color2]} style={styles.gradientContainer}>
      <View style={styles.container}>
        <CustomText style={styles.name}>{getTagCategory()}</CustomText>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradientContainer: {
    borderRadius: 120,
  },
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    minWidth: 40,
  },
  name: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 10,
    color: COLORS.white,
    ...Platform.select({
      android: {
        marginBottom: 3,
      },
    }),
  },
});

export default PostTag;
