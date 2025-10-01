import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// Define the navigation type locally since we can't import from '../types/navigation'
type RootStackParamList = {
  CourseSelection: undefined;
  // Add other screens that you navigate to
};

type CookingSixWeekScreenNavigationProp = {
  navigate: (screen: keyof RootStackParamList) => void;
};

const CookingSixWeekScreen: React.FC = () => {
  const navigation = useNavigation<CookingSixWeekScreenNavigationProp>();

  const handleEnroll = () => {
    navigation.navigate('CourseSelection');
  };

  return (
    <ScrollView style={styles.container}>
      <Image 
        source={{ uri: '../assets/images/cooking-course.jpg' }} 
        style={styles.heroImage}
        resizeMode="cover"
      />
      
      <View style={styles.content}>
        <Text style={styles.title}>Cooking Life Skills Training Program</Text>
        <Text style={styles.price}>R750</Text>
        
        <Text style={styles.sectionTitle}>Program Overview</Text>
        <Text style={styles.description}>
          Our 6-week Cooking Life Skills Training Program is designed to teach essential culinary skills while promoting healthier eating habits and practical cooking techniques. 
          Perfect for beginners and those looking to refine their kitchen skills, this program combines hands-on cooking experience with valuable life skills.
        </Text>

        <Text style={styles.sectionTitle}>6-Week Course Highlights</Text>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>Week 1: Kitchen Fundamentals</Text>
          <Text style={styles.highlightText}>Get started with the basics of kitchen organization and fundamental cooking techniques.</Text>
          <Text style={styles.highlightItem}>• Overview of kitchen tools and equipment</Text>
          <Text style={styles.highlightItem}>• Basic knife skills: chopping, slicing, dicing</Text>
          <Text style={styles.highlightItem}>• Cooking techniques: sautéing, boiling, baking</Text>
          <Text style={styles.highlightItem}>• Safety and hygiene practices</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>Week 2: Meal Planning and Budgeting</Text>
          <Text style={styles.highlightText}>Learn how to plan nutritious and budget-friendly meals.</Text>
          <Text style={styles.highlightItem}>• Principles of meal planning and grocery lists</Text>
          <Text style={styles.highlightItem}>• Budgeting for groceries and reducing waste</Text>
          <Text style={styles.highlightItem}>• Techniques for batch cooking and meal prep</Text>
          <Text style={styles.highlightItem}>• Exploring different dietary needs</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>Week 3: Cooking Techniques</Text>
          <Text style={styles.highlightText}>Enhance your cooking skills with advanced techniques.</Text>
          <Text style={styles.highlightItem}>• Advanced cooking: roasting, grilling, poaching</Text>
          <Text style={styles.highlightItem}>• Understanding flavor profiles and seasoning</Text>
          <Text style={styles.highlightItem}>• Basics of recipe development and modification</Text>
          <Text style={styles.highlightItem}>• Tips for cooking proteins and vegetables</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>Week 4: Healthy Cooking and Nutrition</Text>
          <Text style={styles.highlightText}>Focus on cooking techniques that promote health and wellness.</Text>
          <Text style={styles.highlightItem}>• Basics of nutrition and dietary requirements</Text>
          <Text style={styles.highlightItem}>• Techniques for preparing healthy meals</Text>
          <Text style={styles.highlightItem}>• Incorporating fruits, vegetables, whole grains</Text>
          <Text style={styles.highlightItem}>• Cooking methods that preserve nutrients</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>Week 5: International Cuisine</Text>
          <Text style={styles.highlightText}>Explore global flavors and cooking styles.</Text>
          <Text style={styles.highlightItem}>• Introduction to international cuisines</Text>
          <Text style={styles.highlightItem}>• Techniques and ingredients from different cultures</Text>
          <Text style={styles.highlightItem}>• Understanding cultural significance</Text>
          <Text style={styles.highlightItem}>• Adapting recipes to local ingredients</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>Week 6: Special Occasions and Presentation</Text>
          <Text style={styles.highlightText}>Learn to prepare and present meals for special events.</Text>
          <Text style={styles.highlightItem}>• Techniques for impressive dishes</Text>
          <Text style={styles.highlightItem}>• Presentation skills: plating and garnishing</Text>
          <Text style={styles.highlightItem}>• Planning multi-course meals</Text>
          <Text style={styles.highlightItem}>• Tips for hosting and entertaining</Text>
        </View>

        <Text style={styles.sectionTitle}>Why Choose Our Cooking Program</Text>
        <View style={styles.benefitsGrid}>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>👨‍🍳</Text>
            <Text style={styles.benefitTitle}>Expert Chefs</Text>
            <Text style={styles.benefitText}>Learn from experienced culinary professionals.</Text>
          </View>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>🍳</Text>
            <Text style={styles.benefitTitle}>Interactive Learning</Text>
            <Text style={styles.benefitText}>Practical cooking exercises and applications.</Text>
          </View>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>✅</Text>
            <Text style={styles.benefitTitle}>Personalized Guidance</Text>
            <Text style={styles.benefitText}>Feedback tailored to your individual needs.</Text>
          </View>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>📅</Text>
            <Text style={styles.benefitTitle}>Flexible Scheduling</Text>
            <Text style={styles.benefitText}>Evening and weekend classes available.</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Who Should Enroll</Text>
        <Text style={styles.description}>
          Our program is suitable for anyone looking to improve their cooking skills, whether for personal enjoyment, health, or entertaining. 
          Discover the joy of cooking and enhance your life skills!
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

export default CookingSixWeekScreen;