import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// Define the navigation type locally since we can't import from '../types/navigation'
type RootStackParamList = {
  CourseSelection: undefined;
  // Add other screens that you navigate to
};

type GardenMaintenanceSixWeekScreenNavigationProp = {
  navigate: (screen: keyof RootStackParamList) => void;
};

const GardenMaintenanceSixWeekScreen: React.FC = () => {
  const navigation = useNavigation<GardenMaintenanceSixWeekScreenNavigationProp>();

  const handleEnroll = () => {
    navigation.navigate('CourseSelection');
  };

  return (
    <ScrollView style={styles.container}>
      <Image 
        source={{ uri: '../assets/images/garden-main-course.jpg' }} 
        style={styles.heroImage}
        resizeMode="cover"
      />
      
      <View style={styles.content}>
        <Text style={styles.title}>Garden Maintenance Training Program</Text>
        <Text style={styles.price}>R750</Text>
        
        <Text style={styles.sectionTitle}>Program Overview</Text>
        <Text style={styles.description}>
          Our 6-week Garden Maintenance Training Program offers practical knowledge and hands-on experience to help you keep your garden in top condition throughout the year. 
          Designed for both beginners and those looking to refine their skills, this program covers essential techniques and best practices for maintaining a healthy and beautiful garden.
        </Text>

        <Text style={styles.sectionTitle}>6-Week Course Highlights</Text>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>Week 1: Garden Basics</Text>
          <Text style={styles.highlightText}>Get started with the fundamentals of garden maintenance.</Text>
          <Text style={styles.highlightItem}>• Introduction to garden tools and equipment</Text>
          <Text style={styles.highlightItem}>• Basic gardening techniques: planting, weeding, mulching</Text>
          <Text style={styles.highlightItem}>• Understanding seasonal garden care</Text>
          <Text style={styles.highlightItem}>• Soil preparation and fertilization methods</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>Week 2: Pruning and Plant Care</Text>
          <Text style={styles.highlightText}>Learn the art and science of pruning and plant care.</Text>
          <Text style={styles.highlightItem}>• Techniques for pruning shrubs, trees, and plants</Text>
          <Text style={styles.highlightItem}>• Understanding plant growth cycles</Text>
          <Text style={styles.highlightItem}>• Identifying and managing pests and diseases</Text>
          <Text style={styles.highlightItem}>• Methods for nurturing plants</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>Week 3: Lawn Care and Maintenance</Text>
          <Text style={styles.highlightText}>Focus on the specific needs of lawn care.</Text>
          <Text style={styles.highlightItem}>• Basics of lawn care: mowing, edging, fertilization</Text>
          <Text style={styles.highlightItem}>• Techniques for controlling weeds and pests</Text>
          <Text style={styles.highlightItem}>• Understanding different grass types</Text>
          <Text style={styles.highlightItem}>• Seasonal lawn care practices</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>Week 4: Irrigation and Water Management</Text>
          <Text style={styles.highlightText}>Learn effective irrigation techniques and water management.</Text>
          <Text style={styles.highlightItem}>• Overview of irrigation systems</Text>
          <Text style={styles.highlightItem}>• Techniques for efficient water use</Text>
          <Text style={styles.highlightItem}>• Designing and installing irrigation systems</Text>
          <Text style={styles.highlightItem}>• Troubleshooting and maintenance</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>Week 5: Composting and Soil Health</Text>
          <Text style={styles.highlightText}>Explore composting methods and soil health practices.</Text>
          <Text style={styles.highlightItem}>• Basics of composting: types and processes</Text>
          <Text style={styles.highlightItem}>• Techniques for creating healthy compost</Text>
          <Text style={styles.highlightItem}>• Understanding and testing soil health</Text>
          <Text style={styles.highlightItem}>• Benefits of composting and organic matter</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>Week 6: Seasonal Garden Planning</Text>
          <Text style={styles.highlightText}>Learn how to plan and manage your garden throughout the year.</Text>
          <Text style={styles.highlightItem}>• Planning garden tasks by season</Text>
          <Text style={styles.highlightItem}>• Strategies for crop rotation and bed management</Text>
          <Text style={styles.highlightItem}>• Preparing for seasonal changes</Text>
          <Text style={styles.highlightItem}>• Long-term garden management</Text>
        </View>

        <Text style={styles.sectionTitle}>Why Choose Our Garden Maintenance Program</Text>
        <View style={styles.benefitsGrid}>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>🌿</Text>
            <Text style={styles.benefitTitle}>Expert Gardeners</Text>
            <Text style={styles.benefitText}>Learn from experienced horticulturists.</Text>
          </View>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>🔄</Text>
            <Text style={styles.benefitTitle}>Hands-On Learning</Text>
            <Text style={styles.benefitText}>Practical exercises and garden tasks.</Text>
          </View>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>✅</Text>
            <Text style={styles.benefitTitle}>Personalized Guidance</Text>
            <Text style={styles.benefitText}>Feedback tailored to your garden needs.</Text>
          </View>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>📅</Text>
            <Text style={styles.benefitTitle}>Flexible Scheduling</Text>
            <Text style={styles.benefitText}>Classes available at various times.</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Who Should Enroll</Text>
        <Text style={styles.description}>
          Our program is suitable for homeowners, gardening enthusiasts, and anyone interested in maintaining and enhancing their garden. 
          Keep your garden thriving and beautiful with our comprehensive training program!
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

export default GardenMaintenanceSixWeekScreen;