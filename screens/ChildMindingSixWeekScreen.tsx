import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// Define the navigation type locally since we can't import from '../types/navigation'
type RootStackParamList = {
  CourseSelection: undefined;
  // Add other screens that you navigate to
};

type ChildMindingSixWeekScreenNavigationProp = {
  navigate: (screen: keyof RootStackParamList) => void;
};

const ChildMindingSixWeekScreen: React.FC = () => {
  const navigation = useNavigation<ChildMindingSixWeekScreenNavigationProp>();

  const handleEnroll = () => {
    navigation.navigate('CourseSelection');
  };

  return (
    <ScrollView style={styles.container}>
      <Image 
        source={{ uri: '../assets/images/Child-minding-course.jpg' }} 
        style={styles.heroImage}
        resizeMode="cover"
      />
      
      <View style={styles.content}>
        <Text style={styles.title}>Child Minding Training Program</Text>
        <Text style={styles.price}>R750</Text>
        
        <Text style={styles.sectionTitle}>Program Overview</Text>
        <Text style={styles.description}>
          Our 6-week Child Minding Training Program is designed to provide caregivers, parents, and professionals with the skills and knowledge needed to ensure the well-being, safety, and development of children. 
          This program combines practical experience with theoretical understanding in child care, development, and emergency response.
        </Text>

        <Text style={styles.sectionTitle}>6-Week Course Highlights</Text>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>Week 1: Introduction to Child-Minding</Text>
          <Text style={styles.highlightText}>Learn the core responsibilities and best practices of child-minding.</Text>
          <Text style={styles.highlightItem}>• Overview of child-minding roles and duties</Text>
          <Text style={styles.highlightItem}>• Understanding child development stages</Text>
          <Text style={styles.highlightItem}>• Creating safe and nurturing environments</Text>
          <Text style={styles.highlightItem}>• Effective communication with children and parents</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>Week 2: Child Safety and First Aid</Text>
          <Text style={styles.highlightText}>Focus on essential safety practices and first aid skills.</Text>
          <Text style={styles.highlightItem}>• Child safety and accident prevention</Text>
          <Text style={styles.highlightItem}>• Basic first aid: CPR, cuts, burns, choking</Text>
          <Text style={styles.highlightItem}>• Recognizing signs of illness and injury</Text>
          <Text style={styles.highlightItem}>• Emergency procedures and contacting services</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>Week 3: Nutrition and Healthy Eating</Text>
          <Text style={styles.highlightText}>Learn about nutritional needs and meal planning for children.</Text>
          <Text style={styles.highlightItem}>• Basics of child nutrition and dietary requirements</Text>
          <Text style={styles.highlightItem}>• Planning balanced meals and snacks</Text>
          <Text style={styles.highlightItem}>• Addressing dietary concerns and allergies</Text>
          <Text style={styles.highlightItem}>• Safe food preparation and hygiene practices</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>Week 4: Engaging Activities and Developmental Play</Text>
          <Text style={styles.highlightText}>Explore age-appropriate activities that support development.</Text>
          <Text style={styles.highlightItem}>• Benefits of play in child development</Text>
          <Text style={styles.highlightItem}>• Designing creative activities for various ages</Text>
          <Text style={styles.highlightItem}>• Encouraging social, emotional, and cognitive development</Text>
          <Text style={styles.highlightItem}>• Incorporating educational toys and resources</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>Week 5: Behavior Management and Positive Discipline</Text>
          <Text style={styles.highlightText}>Learn strategies for managing behavior and positive discipline.</Text>
          <Text style={styles.highlightItem}>• Understanding child behavior and challenges</Text>
          <Text style={styles.highlightItem}>• Techniques for positive discipline and boundaries</Text>
          <Text style={styles.highlightItem}>• Strategies for managing challenging behaviors</Text>
          <Text style={styles.highlightItem}>• Building supportive relationships with children</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>Week 6: Communication with Parents and Professionals</Text>
          <Text style={styles.highlightText}>Focus on effective communication strategies with parents.</Text>
          <Text style={styles.highlightItem}>• Best practices for communicating with parents</Text>
          <Text style={styles.highlightItem}>• Collaborating with caregivers and professionals</Text>
          <Text style={styles.highlightItem}>• Handling sensitive topics and feedback</Text>
          <Text style={styles.highlightItem}>• Documentation and reporting practices</Text>
        </View>

        <Text style={styles.sectionTitle}>Why Choose Our Child Minding Program</Text>
        <View style={styles.benefitsGrid}>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>👨‍🏫</Text>
            <Text style={styles.benefitTitle}>Expert Instructors</Text>
            <Text style={styles.benefitText}>Learn from experienced child care professionals.</Text>
          </View>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>🔄</Text>
            <Text style={styles.benefitTitle}>Hands-On Learning</Text>
            <Text style={styles.benefitText}>Practical exercises and real-life scenarios.</Text>
          </View>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>✅</Text>
            <Text style={styles.benefitTitle}>Personalized Guidance</Text>
            <Text style={styles.benefitText}>Feedback tailored to your specific needs.</Text>
          </View>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>📅</Text>
            <Text style={styles.benefitTitle}>Flexible Scheduling</Text>
            <Text style={styles.benefitText}>Classes available at various times.</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Who Should Enroll</Text>
        <Text style={styles.description}>
          This program is suitable for parents, caregivers, child care professionals, and anyone interested in enhancing their skills in child-minding. 
          Equip yourself with essential child-minding skills and provide exceptional care!
        </Text>

        <TouchableOpacity style={styles.enrollButton} onPress={handleEnroll}>
          <Text style={styles.enrollButtonText}>Enroll Now</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  heroImage: {
    width: '100%',
    height: 250,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0055a5',
    marginBottom: 10,
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#f57f29',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0055a5',
    marginTop: 20,
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
    marginBottom: 10,
  },
  highlight: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#0055a5',
  },
  highlightTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0055a5',
    marginBottom: 8,
  },
  highlightText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
  },
  highlightItem: {
    fontSize: 14,
    color: '#333',
    marginLeft: 10,
    marginBottom: 4,
  },
  benefitsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  benefitCard: {
    width: '48%',
    backgroundColor: '#e6f0f7',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    alignItems: 'center',
  },
  benefitIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  benefitTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0055a5',
    marginBottom: 8,
    textAlign: 'center',
  },
  benefitText: {
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
  },
  enrollButton: {
    backgroundColor: '#0055a5',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 40,
  },
  enrollButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default ChildMindingSixWeekScreen;