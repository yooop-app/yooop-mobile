import { StyleSheet, View } from 'react-native';
import { COLORS } from '../../styles/Theme';
import CustomText from '../CustomText';
import PostAuthor from './PostAuthor';
import PostEventInfo from './PostEventInfo';
import PostActions from './PostActions';


const PostCard = () => {
  return (
    <View style={styles.container}>
      <PostAuthor />
      <CustomText style={styles.title}>Embrace AI in Your Workflow</CustomText>
      <View style={styles.image} />
      <CustomText style={styles.text}>
        Just tested a new AI tool that automates repetitive tasks! Have you integrated AI into your daily routine? Let’s discuss! Show more
      </CustomText>

      <PostEventInfo />
      <View style={styles.separator} />
      <PostActions />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    shadowColor: COLORS.black,
    shadowOffset: {
      width: 0,
      height: -1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8.0,
    elevation: 12,
  },
  image: {
    width: '100%',
    height: 175,
    backgroundColor: COLORS.lightGray,
    borderRadius: 8,
  },
  title: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 16,
    color: COLORS.textBlack,
    marginBottom: 12,
  },
  text: {
    marginTop: 12,
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: COLORS.textBlack,
  },
  separator: {
    width: '100%',
    height: 1,
    backgroundColor: COLORS.lightGray,
    marginTop: 12,
    marginBottom: 12,
  },
});

export default PostCard;
