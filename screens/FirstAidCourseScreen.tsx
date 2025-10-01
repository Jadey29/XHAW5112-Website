import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet, Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// Define the navigation type locally since we can't import from '../types/navigation'
type RootStackParamList = {
  CourseSelection: undefined;
  // Add other screens that you navigate to
};

type FirstAidCourseScreenNavigationProp = {
  navigate: (screen: keyof RootStackParamList) => void;
};

const FirstAidCourseScreen: React.FC = () => {
  const navigation = useNavigation<FirstAidCourseScreenNavigationProp>();

  const handleEnroll = () => {
    navigation.navigate('CourseSelection');
  };

  return (
    <ScrollView style={styles.container}>
      <Image 
        source={{ uri: '../assets/images/first-aid-course.jpg' }} 
        style={styles.heroImage}
        resizeMode="cover"
      />
      
      <View style={styles.content}>
        <Text style={styles.title}>First Aid Training Program</Text>
        <Text style={styles.price}>R1500</Text>
        
        <Text style={styles.sectionTitle}>Program Overview</Text>
        <Text style={styles.description}>
          Our 6-month First Aid Training Program is designed to equip participants with essential life-saving skills and the confidence to act effectively in emergencies. 
          This comprehensive program covers a wide range of first aid techniques, ensuring that you are prepared to handle various medical situations with competence and care.
        </Text>

        <Text style={styles.sectionTitle}>Course Highlights</Text>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>1. Introduction to First Aid</Text>
          <Text style={styles.highlightText}>Understanding the principles and importance of first aid.</Text>
          <Text style={styles.highlightItem}>• Understanding the principles and importance of first aid.</Text>
          <Text style={styles.highlightItem}>• Legal and ethical considerations in providing assistance.</Text>
          <Text style={styles.highlightItem}>• Basic equipment and supplies.</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>2. CPR and AED Training</Text>
          <Text style={styles.highlightText}>Cardiopulmonary resuscitation techniques for all ages.</Text>
          <Text style={styles.highlightItem}>• Cardiopulmonary resuscitation (CPR) techniques for adults, children, and infants.</Text>
          <Text style={styles.highlightItem}>• Proper use of Automated External Defibrillators (AEDs).</Text>
          <Text style={styles.highlightItem}>• Recognizing and responding to cardiac emergencies.</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>3. Wound Care and Infection Control</Text>
          <Text style={styles.highlightText}>Techniques for cleaning, dressing, and managing wounds.</Text>
          <Text style={styles.highlightItem}>• Techniques for cleaning, dressing, and managing wounds.</Text>
          <Text style={styles.highlightItem}>• Addressing and preventing infection.</Text>
          <Text style={styles.highlightItem}>• Treatment of minor injuries and burns.</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>4. Medical Emergencies</Text>
          <Text style={styles.highlightText}>Identifying and managing symptoms of common medical emergencies.</Text>
          <Text style={styles.highlightItem}>• Identifying and managing symptoms of common medical emergencies, including allergic reactions, asthma attacks, and seizures.</Text>
          <Text style={styles.highlightItem}>• Recognizing signs of shock and appropriate intervention.</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>5. Trauma Management</Text>
          <Text style={styles.highlightText}>Assessing and responding to trauma injuries.</Text>
          <Text style={styles.highlightItem}>• Assessing and responding to trauma injuries such as fractures, sprains, and head injuries.</Text>
          <Text style={styles.highlightItem}>• Techniques for immobilization and safe patient transport.</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>6. Environmental and Behavioral Emergencies</Text>
          <Text style={styles.highlightText}>Handling emergencies related to environmental factors.</Text>
          <Text style={styles.highlightItem}>• Handling emergencies related to environmental factors like heatstroke, hypothermia, and poisoning.</Text>
          <Text style={styles.highlightItem}>• Addressing behavioral emergencies and mental health crises.</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>7. Practical Skills and Simulations</Text>
          <Text style={styles.highlightText}>Hands-on practice through realistic scenarios.</Text>
          <Text style={styles.highlightItem}>• Hands-on practice through realistic scenarios and simulations.</Text>
          <Text style={styles.highlightItem}>• Building confidence and proficiency in applying first aid techniques.</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>8. Certification and Assessment</Text>
          <Text style={styles.highlightText}>Comprehensive assessments to evaluate knowledge and skills.</Text>
          <Text style={styles.highlightItem}>• Comprehensive assessments to evaluate knowledge and practical skills.</Text>
          <Text style={styles.highlightItem}>• Certification upon successful completion, recognized by leading health and safety organizations.</Text>
        </View>

        <Text style={styles.sectionTitle}>Why Choose Our First Aid Program</Text>
        <View style={styles.benefitsGrid}>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>👨‍⚕️</Text>
            <Text style={styles.benefitTitle}>Expert Instructors</Text>
            <Text style={styles.benefitText}>Learn from certified professionals with extensive experience in emergency medical services.</Text>
          </View>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>🔄</Text>
            <Text style={styles.benefitTitle}>Hands-On Learning</Text>
            <Text style={styles.benefitText}>Gain practical experience through interactive sessions and real-life simulations.</Text>
          </View>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>📅</Text>
            <Text style={styles.benefitTitle}>Flexible Schedule</Text>
            <Text style={styles.benefitText}>Options for evening and weekend classes to fit your busy lifestyle.</Text>
          </View>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>📜</Text>
            <Text style={styles.benefitTitle}>Certification</Text>
            <Text style={styles.benefitText}>Receive a nationally recognized certificate upon successful completion.</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Who Should Enroll</Text>
        <Text style={styles.description}>
          This program is ideal for individuals who want to enhance their ability to respond effectively in emergency situations, including parents, teachers, coaches, and anyone interested in acquiring life-saving skills.
        </Text>
        <Text style={styles.description}>
          Join us to become a confident first responder and make a difference in emergencies!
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
    color: '##333',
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

export default FirstAidCourseScreen;