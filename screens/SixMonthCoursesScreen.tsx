import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CourseCard from '../components/common/CourseCard';
import { sixMonthCourses } from '../data/courses';

// Define navigation types
type RootStackParamList = {
  FirstAidCourseScreen: undefined;
  SewingCourseScreen: undefined;
  LandscapingCourse: undefined;
  LifeSkillsCourseScreen: undefined;
  CourseSelection: undefined;
};

type SixMonthCoursesScreenNavigationProp = {
  navigate: (screen: keyof RootStackParamList, params?: any) => void;
};

const SixMonthCoursesScreen: React.FC = () => {
  const navigation = useNavigation<SixMonthCoursesScreenNavigationProp>();

  const handleCoursePress = (courseId: string) => {
    // Map course IDs to their respective screens
    const screenMap: { [key: string]: keyof RootStackParamList } = {
      'first-aid': 'FirstAidCourseScreen',
      'sewing': 'SewingCourseScreen',
      'landscaping': 'LandscapingCourse',
      'life-skills': 'LifeSkillsCourseScreen',
    };

    const screenName = screenMap[courseId];
    if (screenName) {
      navigation.navigate(screenName);
    } else {
      // Fallback to course selection if screen not found
      navigation.navigate('CourseSelection');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Six-Month Courses</Text>
        <Text style={styles.subtitle}>
          Our comprehensive six-month courses provide in-depth training and practical skills to help you excel in your chosen field.
        </Text>
      </View>

      <View style={styles.coursesContainer}>
        {sixMonthCourses.map((course) => (
          <CourseCard
            key={course.id}
            id={course.id}
            title={course.title}
            description={course.description}
            price={course.price}
            image={course.image}
            courseType="six-month"
            onPress={() => handleCoursePress(course.id)}
          />
        ))}
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.infoTitle}>Why Choose Our Six-Month Courses?</Text>
        <Text style={styles.infoText}>
          Our six-month courses are designed to provide comprehensive training that combines theoretical knowledge with practical application. 
          With experienced instructors and hands-on learning opportunities, you'll gain the skills and confidence needed to excel in your chosen field.
        </Text>
        <Text style={styles.infoText}>
          All courses include certification upon successful completion, giving you a valuable credential to enhance your career prospects.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 16,
  },
  header: {
    marginBottom: 20,
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0055a5',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    lineHeight: 24,
  },
  coursesContainer: {
    marginBottom: 20,
  },
  infoSection: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0055a5',
    marginBottom: 15,
    textAlign: 'center',
  },
  infoText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 15,
    lineHeight: 24,
  },
});

export default SixMonthCoursesScreen;