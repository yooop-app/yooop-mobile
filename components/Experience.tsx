import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { COLORS, SPACES } from '../styles/Theme';
import CustomText from './CustomText';
import edit from '../assets/images/edit.png';
import { Layout } from '../styles';
import briefcase from '../assets/images/briefcase.png';
import { useAtomValue } from 'jotai';
import { sessionStore } from '../store/SessionStore';
import { Experience as ExperienceType } from '../models/experience.model';

interface ExperienceProps {
  experience: ExperienceType;
}

const Experience = ({ experience }: ExperienceProps) => {
  const currentUser = useAtomValue(sessionStore);
  const isOwnExperience = currentUser?._id === experience?.user?._id;

  console.log('Experience', experience);

  return (
    <View style={styles.container}>
      <View style={Layout.row}>
        <View style={styles.image}>
          <Image source={briefcase} style={Layout.icon24} />
        </View>
        <View style={SPACES['mLeft-16']}>
          <CustomText style={styles.title}>{experience?.user?.industryRole}</CustomText>
          <CustomText style={[styles.text, styles.black]}>{experience?.companyName}</CustomText>
          <CustomText style={styles.text}>
            {experience?.startDate} - {experience?.currentWorkplace ? 'Present' : experience?.endDate}
          </CustomText>
          <CustomText style={styles.text}>{experience?.locationName}</CustomText>
        </View>
      </View>

      {isOwnExperience && (
        <TouchableOpacity onPress={() => ''}>
          <Image source={edit} style={Layout.icon24} />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: COLORS.white,
    borderRadius: 8,
    padding: 8,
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
    backgroundColor: COLORS.apricot,
    borderRadius: 8,
    width: 56,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontFamily: 'PlusJakartaSans-Bold',
    fontSize: 14,
    color: COLORS.black,
  },
  text: {
    fontFamily: 'PlusJakartaSans-Regular',
    fontSize: 14,
    color: COLORS.darkGray,
    marginTop: 4,
  },
  black: {
    color: COLORS.black,
  },
});

export default Experience;
