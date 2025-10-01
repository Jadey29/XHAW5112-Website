import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import CourseCard from '../components/common/CourseCard';
import { sixWeekCourses } from '../data/courses';

// Define navigation types
type RootStackParamList = {
  CookingSixWeekScreen: undefined;
  ChildMindingSixWeekScreen: undefined;
  GardenMaintenanceSixWeekScreen: undefined;
  CourseSelection: undefined;
};

type SixWeekCoursesScreenNavigationProp = {
  navigate: (screen: keyof RootStackParamList, params?: any) => void;
};

const SixWeekCoursesScreen: React.FC = () => {
  const navigation = useNavigation<SixWeekCoursesScreenNavigationProp>();

  const handleCoursePress = (courseId: string) => {
    // Map course IDs to their respective screens
    const screenMap: { [key: string]: keyof RootStackParamList } = {
      'cooking': 'CookingSixWeekScreen',
      'child-minding': 'ChildMindingSixWeekScreen',
      'garden-maintenance': 'GardenMaintenanceSixWeekScreen',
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
        <Text style={styles.title}>Six-Week Courses</Text>
        <Text style={styles.subtitle}>
          Our focused six-week courses provide practical skills and knowledge to help you quickly enhance your capabilities.
        </Text>
      </View>

      <View style={styles.coursesContainer}>
        {sixWeekCourses.map((course) => (
          <CourseCard
            key={course.id}
            id={course.id}
            title={course.title}
            description={course.description}
            price={course.price}
            image={course.image}
            courseType="six-week"
            onPress={() => handleCoursePress(course.id)}
          />
        ))}
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.infoTitle}>Why Choose Our Six-Week Courses?</Text>
        <Text style={styles.infoText}>
          Our six-week courses are designed to provide focused, practical training that delivers immediate results. 
          With concentrated curriculum and hands-on learning, you'll quickly gain valuable skills that can be applied right away.
        </Text>
        <Text style={styles.infoText}>
          All courses include certification upon successful completion, giving you a valuable credential to enhance your career prospects in a short timeframe.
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

export default SixWeekCoursesScreen;