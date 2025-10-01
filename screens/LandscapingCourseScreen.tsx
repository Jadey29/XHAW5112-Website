import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// Define the navigation type locally since we can't import from '../types/navigation'
type RootStackParamList = {
  CourseSelection: undefined;
  // Add other screens that you navigate to
};

type LandscapingCourseScreenNavigationProp = {
  navigate: (screen: keyof RootStackParamList) => void;
};

const LandscapingCourseScreen: React.FC = () => {
  const navigation = useNavigation<LandscapingCourseScreenNavigationProp>();

  const handleEnroll = () => {
    navigation.navigate('CourseSelection');
  };

  return (
    <ScrollView style={styles.container}>
      <Image 
        source={{ uri: '../assets/images/landscaping-course.jpg' }} 
        style={styles.heroImage}
        resizeMode="cover"
      />
      
      <View style={styles.content}>
        <Text style={styles.title}>Landscaping Training Program</Text>
        <Text style={styles.price}>R1500</Text>
        
        <Text style={styles.sectionTitle}>Program Overview</Text>
        <Text style={styles.description}>
          Our Landscaping Training Program is designed to provide comprehensive knowledge and practical skills in landscape design, installation, and maintenance. 
          This program covers everything from basic gardening techniques to advanced landscape design principles, preparing you for a rewarding career in landscaping or to enhance your own property.
        </Text>

        <Text style={styles.sectionTitle}>Course Highlights</Text>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>1. Introduction to Landscaping</Text>
          <Text style={styles.highlightText}>Foundational knowledge of landscaping principles and practices.</Text>
          <Text style={styles.highlightItem}>• Understanding landscape design principles: balance, unity, and proportion.</Text>
          <Text style={styles.highlightItem}>• Introduction to soil science and plant nutrition.</Text>
          <Text style={styles.highlightItem}>• Basic tools and equipment used in landscaping.</Text>
          <Text style={styles.highlightItem}>• Site analysis and assessment techniques.</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>2. Plant Selection and Care</Text>
          <Text style={styles.highlightText}>Learn to choose and maintain plants for different landscape settings.</Text>
          <Text style={styles.highlightItem}>• Identifying suitable plants for different climates and soil types.</Text>
          <Text style={styles.highlightItem}>• Plant propagation techniques: seeding, cutting, and division.</Text>
          <Text style={styles.highlightItem}>• Proper planting techniques and seasonal care.</Text>
          <Text style={styles.highlightItem}>• Pest and disease management in landscape plants.</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>3. Landscape Design Principles</Text>
          <Text style={styles.highlightText}>Develop skills in creating functional and aesthetically pleasing landscape designs.</Text>
          <Text style={styles.highlightItem}>• Elements of design: color, texture, form, and line.</Text>
          <Text style={styles.highlightItem}>• Creating landscape plans and drawings.</Text>
          <Text style={styles.highlightItem}>• Designing for different spaces: residential, commercial, and public areas.</Text>
          <Text style={styles.highlightItem}>• Incorporating hardscape elements into designs.</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>4. Hardscape Installation</Text>
          <Text style={styles.highlightText}>Learn to install non-plant elements in landscapes.</Text>
          <Text style={styles.highlightItem}>• Working with pavers, stones, and bricks for pathways and patios.</Text>
          <Text style={styles.highlightItem}>• Building retaining walls and steps.</Text>
          <Text style={styles.highlightItem}>• Installing water features: fountains, ponds, and waterfalls.</Text>
          <Text style={styles.highlightItem}>• Basic construction techniques and safety practices.</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>5. Irrigation Systems and Water Management</Text>
          <Text style={styles.highlightText}>Understand efficient water use in landscaping.</Text>
          <Text style={styles.highlightItem}>• Designing and installing irrigation systems.</Text>
          <Text style={styles.highlightItem}>• Water conservation techniques and drought-tolerant landscaping.</Text>
          <Text style={styles.highlightItem}>• Drainage solutions for landscape areas.</Text>
          <Text style={styles.highlightItem}>• Maintenance and troubleshooting of irrigation systems.</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>6. Sustainable Landscaping Practices</Text>
          <Text style={styles.highlightText}>Learn eco-friendly approaches to landscaping.</Text>
          <Text style={styles.highlightItem}>• Principles of sustainable landscape design.</Text>
          <Text style={styles.highlightItem}>• Using native plants and creating wildlife habitats.</Text>
          <Text style={styles.highlightItem}>• Organic gardening practices and natural pest control.</Text>
          <Text style={styles.highlightItem}>• Composting and soil improvement techniques.</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>7. Landscape Maintenance</Text>
          <Text style={styles.highlightText}>Develop skills in maintaining healthy and attractive landscapes.</Text>
          <Text style={styles.highlightItem}>• Pruning techniques for trees and shrubs.</Text>
          <Text style={styles.highlightItem}>• Lawn care: mowing, fertilizing, and aerating.</Text>
          <Text style={styles.highlightItem}>• Seasonal maintenance schedules.</Text>
          <Text style={styles.highlightItem}>• Troubleshooting common landscape problems.</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>8. Business Practices in Landscaping</Text>
          <Text style={styles.highlightText}>Learn the business side of landscaping for those interested in professional practice.</Text>
          <Text style={styles.highlightItem}>• Estimating and bidding on landscape projects.</Text>
          <Text style={styles.highlightItem}>• Client relations and communication skills.</Text>
          <Text style={styles.highlightItem}>• Project management for landscape installations.</Text>
          <Text style={styles.highlightItem}>• Marketing your landscaping services.</Text>
        </View>

        <Text style={styles.sectionTitle}>Why Choose Our Landscaping Program</Text>
        <View style={styles.benefitsGrid}>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>🌿</Text>
            <Text style={styles.benefitTitle}>Expert Instructors</Text>
            <Text style={styles.benefitText}>Learn from experienced landscape professionals with years of industry knowledge.</Text>
          </View>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>🔄</Text>
            <Text style={styles.benefitTitle}>Hands-On Learning</Text>
            <Text style={styles.benefitText}>Gain practical experience through real-world projects and site visits.</Text>
          </View>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>📅</Text>
            <Text style={styles.benefitTitle}>Flexible Schedule</Text>
            <Text style={styles.benefitText}>Options for evening and weekend classes to fit your busy lifestyle.</Text>
          </View>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>📜</Text>
            <Text style={styles.benefitTitle}>Certification</Text>
            <Text style={styles.benefitText}>Receive a certificate upon successful completion to enhance your career prospects.</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Who Should Enroll</Text>
        <Text style={styles.description}>
          This program is ideal for individuals interested in pursuing a career in landscaping, garden enthusiasts looking to enhance their skills, property owners wanting to improve their outdoor spaces, and anyone with a passion for plants and outdoor design.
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

export default LandscapingCourseScreen;