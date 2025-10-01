import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// Define the navigation type locally since we can't import from '../types/navigation'
type RootStackParamList = {
  CourseSelection: undefined;
  // Add other screens that you navigate to
};

type LifeSkillsCourseScreenNavigationProp = {
  navigate: (screen: keyof RootStackParamList) => void;
};

const LifeSkillsCourseScreen: React.FC = () => {
  const navigation = useNavigation<LifeSkillsCourseScreenNavigationProp>();

  const handleEnroll = () => {
    navigation.navigate('CourseSelection');
  };

  return (
    <ScrollView style={styles.container}>
      <Image 
        source={{ uri: '../assets/images/life-skills-course.jpg' }}
        style={styles.heroImage}
        resizeMode="cover"
      />
      
      <View style={styles.content}>
        <Text style={styles.title}>Life Skills Training Program</Text>
        <Text style={styles.price}>R1500</Text>
        
        <Text style={styles.sectionTitle}>Program Overview</Text>
        <Text style={styles.description}>
          Our Life Skills Training Program is designed to equip individuals with essential practical skills needed for everyday living and personal development. 
          This comprehensive program covers a wide range of topics from financial literacy to home maintenance, providing you with the knowledge and confidence to handle various life situations effectively.
        </Text>

        <Text style={styles.sectionTitle}>Course Highlights</Text>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>1. Financial Literacy and Money Management</Text>
          <Text style={styles.highlightText}>Develop skills to manage your finances effectively.</Text>
          <Text style={styles.highlightItem}>• Budgeting and expense tracking techniques.</Text>
          <Text style={styles.highlightItem}>• Understanding credit, loans, and debt management.</Text>
          <Text style={styles.highlightItem}>• Basic investing principles and retirement planning.</Text>
          <Text style={styles.highlightItem}>• Banking services and how to use them wisely.</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>2. Basic Home Maintenance</Text>
          <Text style={styles.highlightText}>Learn essential skills for maintaining your home.</Text>
          <Text style={styles.highlightItem}>• Basic plumbing repairs: fixing leaks, unclogging drains.</Text>
          <Text style={styles.highlightItem}>• Electrical safety and simple repairs.</Text>
          <Text style={styles.highlightItem}>• Painting techniques and wall repair.</Text>
          <Text style={styles.highlightItem}>• Preventive maintenance for home systems.</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>3. Cooking and Nutrition Fundamentals</Text>
          <Text style={styles.highlightText}>Develop skills for preparing healthy, economical meals.</Text>
          <Text style={styles.highlightItem}>• Basic cooking techniques and kitchen safety.</Text>
          <Text style={styles.highlightItem}>• Meal planning and grocery shopping on a budget.</Text>
          <Text style={styles.highlightItem}>• Understanding nutrition labels and dietary needs.</Text>
          <Text style={styles.highlightItem}>• Food storage and preservation methods.</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>4. Time Management and Organization</Text>
          <Text style={styles.highlightText}>Learn strategies to manage your time effectively.</Text>
          <Text style={styles.highlightItem}>• Prioritization techniques and goal setting.</Text>
          <Text style={styles.highlightItem}>• Creating effective schedules and routines.</Text>
          <Text style={styles.highlightItem}>• Organizational systems for home and work.</Text>
          <Text style={styles.highlightItem}>• Strategies for overcoming procrastination.</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>5. Communication and Interpersonal Skills</Text>
          <Text style={styles.highlightText}>Develop effective communication skills for personal and professional success.</Text>
          <Text style={styles.highlightItem}>• Active listening and effective speaking techniques.</Text>
          <Text style={styles.highlightItem}>• Conflict resolution and negotiation skills.</Text>
          <Text style={styles.highlightItem}>• Building and maintaining healthy relationships.</Text>
          <Text style={styles.highlightItem}>• Professional communication in workplace settings.</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>6. Health and Wellness Practices</Text>
          <Text style={styles.highlightText}>Learn to maintain physical and mental well-being.</Text>
          <Text style={styles.highlightItem}>• Basic first aid and emergency response.</Text>
          <Text style={styles.highlightItem}>• Stress management techniques.</Text>
          <Text style={styles.highlightItem}>• Developing healthy exercise and sleep habits.</Text>
          <Text style={styles.highlightItem}>• Preventive healthcare and when to seek medical attention.</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>7. Digital Literacy and Technology Skills</Text>
          <Text style={styles.highlightText}>Develop essential technology skills for modern life.</Text>
          <Text style={styles.highlightItem}>• Basic computer operations and software use.</Text>
          <Text style={styles.highlightItem}>• Internet safety and cybersecurity practices.</Text>
          <Text style={styles.highlightItem}>• Using digital tools for communication and productivity.</Text>
          <Text style={styles.highlightItem}>• Navigating online services and resources.</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>8. Career Development and Job Readiness</Text>
          <Text style={styles.highlightText}>Prepare for employment and career advancement.</Text>
          <Text style={styles.highlightItem}>• Resume writing and interview techniques.</Text>
          <Text style={styles.highlightItem}>• Professional etiquette and workplace behavior.</Text>
          <Text style={styles.highlightItem}>• Job search strategies and networking.</Text>
          <Text style={styles.highlightItem}>• Career planning and skill development.</Text>
        </View>

        <Text style={styles.sectionTitle}>Why Choose Our Life Skills Program</Text>
        <View style={styles.benefitsGrid}>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>📚</Text>
            <Text style={styles.benefitTitle}>Comprehensive Curriculum</Text>
            <Text style={styles.benefitText}>Covers all essential areas of practical life skills.</Text>
          </View>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>🔄</Text>
            <Text style={styles.benefitTitle}>Practical Approach</Text>
            <Text style={styles.benefitText}>Hands-on learning with real-world applications.</Text>
          </View>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>👥</Text>
            <Text style={styles.benefitTitle}>Experienced Instructors</Text>
            <Text style={styles.benefitText}>Learn from professionals with expertise in each subject area.</Text>
          </View>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>🌍</Text>
            <Text style={styles.benefitTitle}>Relevant Skills</Text>
            <Text style={styles.benefitText}>Learn skills that are immediately applicable to daily life.</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Who Should Enroll</Text>
        <Text style={styles.description}>
          This program is ideal for young adults preparing for independent living, individuals seeking to improve their daily life management skills, anyone looking to increase their self-sufficiency, and those wanting to build confidence in handling various life situations.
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

export default LifeSkillsCourseScreen;