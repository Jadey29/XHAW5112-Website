import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet, Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// Define the navigation type with all screens
type RootStackParamList = {
  CourseSelection: undefined;
  CourseDetail: {
    courseId: string;
    courseType: 'six-month' | 'six-week';
    title?: string;
  };
  SixMonthCourses: undefined;
  SixWeekCourses: undefined;
  Contact: undefined;
  FirstAidCourse: undefined;
  SewingCourse: undefined;
  LandscapingCourse: undefined;
  LifeSkillsCourse: undefined;
  ChildMindingCourse: undefined;
  // Add other course screens as needed
};

type HomeScreenNavigationProp = {
  navigate: (screen: keyof RootStackParamList, params?: any) => void;
};

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.hero}>
        <Image 
          source={{ uri: './assets/images/homepage.jpg' }} 
          style={styles.heroImage}
          resizeMode="cover"
        />
        <View style={styles.heroOverlay}>
          <Text style={styles.heroTitle}>Empowering the Nation</Text>
          <Text style={styles.heroSubtitle}>Transforming lives through skills development and education</Text>
          <TouchableOpacity 
            style={styles.heroButton}
            onPress={() => navigation.navigate('CourseSelection')}
          >
            <Text style={styles.heroButtonText}>Explore Our Courses</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Our Story</Text>
        <Text style={styles.sectionText}>
          Founded in 2018 by Precious Radebe, Empowering the Nation was born from personal experience—watching 
          family members struggle due to lack of formal education and skills training. Our initiative provides 
          the chances they never had: opportunities to rise above circumstances and create better futures.
        </Text>
      </View>

      <View style={styles.features}>
        <Text style={styles.sectionTitle}>Why Choose Us</Text>
        <View style={styles.featureGrid}>
          <View style={styles.featureCard}>
            <Text style={styles.featureIcon}>🎓</Text>
            <Text style={styles.featureTitle}>Quality Education</Text>
            <Text style={styles.featureText}>Our courses are designed by industry experts to provide practical, real-world skills.</Text>
          </View>
          <View style={styles.featureCard}>
            <Text style={styles.featureIcon}>👥</Text>
            <Text style={styles.featureTitle}>Expert Instructors</Text>
            <Text style={styles.featureText}>Learn from professionals with years of experience in their respective fields.</Text>
          </View>
          <View style={styles.featureCard}>
            <Text style={styles.featureIcon}>❤️</Text>
            <Text style={styles.featureTitle}>Community Impact</Text>
            <Text style={styles.featureText}>Join a movement that's transforming lives and uplifting communities across South Africa.</Text>
          </View>
        </View>
      </View>

      <View style={styles.stats}>
        <Text style={[styles.sectionTitle, { color: 'white' }]}>Our Impact</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>500+</Text>
            <Text style={styles.statLabel}>Students Trained</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Courses Offered</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>95%</Text>
            <Text style={styles.statLabel}>Success Rate</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>5</Text>
            <Text style={styles.statLabel}>Years of Excellence</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Course Categories</Text>
        <View style={styles.courseCategories}>
          <TouchableOpacity 
            style={styles.categoryCard}
            onPress={() => navigation.navigate('SixMonthCourses')}
          >
            <Text style={styles.categoryIcon}>📚</Text>
            <Text style={styles.categoryTitle}>Six-Month Courses</Text>
            <Text style={styles.categoryDesc}>Comprehensive training programs</Text>
            <Text style={styles.categoryPrice}>From R1500</Text>
            <Text style={styles.categoryCta}>View Courses →</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.categoryCard}
            onPress={() => navigation.navigate('SixWeekCourses')}
          >
            <Text style={styles.categoryIcon}>⚡</Text>
            <Text style={styles.categoryTitle}>Six-Week Courses</Text>
            <Text style={styles.categoryDesc}>Focused skills training</Text>
            <Text style={styles.categoryPrice}>From R750</Text>
            <Text style={styles.categoryCta}>View Courses →</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Popular Courses</Text>
        <View style={styles.coursePreview}>
          <TouchableOpacity 
            style={styles.coursePreviewCard}
            onPress={() => navigation.navigate('FirstAidCourse')}
          >
            <Text style={styles.coursePreviewTitle}>First Aid Training</Text>
            <Text style={styles.coursePreviewDesc}>Learn essential life-saving skills</Text>
            <Text style={styles.coursePreviewPrice}>R1500</Text>
            <Text style={styles.coursePreviewDuration}>6 Months</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.coursePreviewCard}
            onPress={() => navigation.navigate('ChildMindingCourse')}
          >
            <Text style={styles.coursePreviewTitle}>Child Minding</Text>
            <Text style={styles.coursePreviewDesc}>Essential skills for child care</Text>
            <Text style={styles.coursePreviewPrice}>R750</Text>
            <Text style={styles.coursePreviewDuration}>6 Weeks</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.coursePreviewCard}
            onPress={() => navigation.navigate('SewingCourse')}
          >
            <Text style={styles.coursePreviewTitle}>Sewing</Text>
            <Text style={styles.coursePreviewDesc}>Master garment creation</Text>
            <Text style={styles.coursePreviewPrice}>R1500</Text>
            <Text style={styles.coursePreviewDuration}>6 Months</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.coursePreviewCard}
            onPress={() => navigation.navigate('LandscapingCourse')}
          >
            <Text style={styles.coursePreviewTitle}>Landscaping</Text>
            <Text style={styles.coursePreviewDesc}>Create beautiful outdoor spaces</Text>
            <Text style={styles.coursePreviewPrice}>R1500</Text>
            <Text style={styles.coursePreviewDuration}>6 Months</Text>
          </TouchableOpacity>
        </View>
        
        <TouchableOpacity 
          style={styles.viewAllButton}
          onPress={() => navigation.navigate('CourseSelection')}
        >
          <Text style={styles.viewAllButtonText}>View All Courses & Fee Calculator</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.ctaSection}>
        <Text style={[styles.sectionTitle, { color: 'white' }]}>Ready to Transform Your Future?</Text>
        <Text style={styles.ctaText}>Join hundreds of individuals who have elevated their skills and changed their lives through our programs.</Text>
        
        <View style={styles.ctaButtons}>
          <TouchableOpacity 
            style={styles.ctaButton}
            onPress={() => navigation.navigate('CourseSelection')}
          >
            <Text style={styles.ctaButtonText}>Enroll Today</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.ctaButton, styles.ctaButtonSecondary]}
            onPress={() => navigation.navigate('Contact')}
          >
            <Text style={styles.ctaButtonSecondaryText}>Contact Us</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Quick Navigation Footer */}
      <View style={styles.quickNav}>
        <Text style={styles.quickNavTitle}>Quick Links</Text>
        <View style={styles.quickNavGrid}>
          <TouchableOpacity 
            style={styles.quickNavItem}
            onPress={() => navigation.navigate('SixMonthCourses')}
          >
            <Text style={styles.quickNavIcon}>📚</Text>
            <Text style={styles.quickNavText}>6-Month Courses</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.quickNavItem}
            onPress={() => navigation.navigate('SixWeekCourses')}
          >
            <Text style={styles.quickNavIcon}>⚡</Text>
            <Text style={styles.quickNavText}>6-Week Courses</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.quickNavItem}
            onPress={() => navigation.navigate('CourseSelection')}
          >
            <Text style={styles.quickNavIcon}>💰</Text>
            <Text style={styles.quickNavText}>Fee Calculator</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.quickNavItem}
            onPress={() => navigation.navigate('Contact')}
          >
            <Text style={styles.quickNavIcon}>📞</Text>
            <Text style={styles.quickNavText}>Contact</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  hero: {
    position: 'relative',
    height: 400,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 20,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  heroSubtitle: {
    fontSize: 16,
    color: 'white',
    marginBottom: 20,
  },
  heroButton: {
    backgroundColor: '#f57f29',
    padding: 15,
    borderRadius: 5,
    alignSelf: 'flex-start',
  },
  heroButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  section: {
    padding: 20,
    backgroundColor: 'white',
    marginVertical: 10,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0055a5',
    marginBottom: 15,
    textAlign: 'center',
  },
  sectionText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
    textAlign: 'center',
  },
  features: {
    padding: 20,
    backgroundColor: 'white',
    marginVertical: 10,
  },
  featureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  featureCard: {
    width: '100%',
    backgroundColor: '#e6f0f7',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    alignItems: 'center',
  },
  featureIcon: {
    fontSize: 32,
    marginBottom: 10,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0055a5',
    marginBottom: 8,
    textAlign: 'center',
  },
  featureText: {
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
  },
  stats: {
    padding: 20,
    backgroundColor: '#0055a5',
    marginVertical: 10,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
    margin: 10,
    minWidth: 100,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: 'white',
    textAlign: 'center',
  },
  courseCategories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  categoryCard: {
    width: '100%',
    backgroundColor: '#e6f0f7',
    padding: 20,
    borderRadius: 8,
    marginBottom: 15,
    alignItems: 'center',
  },
  categoryIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  categoryTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0055a5',
    marginBottom: 5,
    textAlign: 'center',
  },
  categoryDesc: {
    fontSize: 14,
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  categoryPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#f57f29',
    marginBottom: 10,
  },
  categoryCta: {
    fontSize: 14,
    color: '#0055a5',
    fontWeight: '600',
  },
  coursePreview: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  coursePreviewCard: {
    width: '100%',
    backgroundColor: '#e6f0f7',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  coursePreviewTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0055a5',
    marginBottom: 5,
  },
  coursePreviewDesc: {
    fontSize: 14,
    color: '#333',
    marginBottom: 10,
  },
  coursePreviewPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#f57f29',
    marginBottom: 5,
  },
  coursePreviewDuration: {
    fontSize: 14,
    color: '#666',
  },
  viewAllButton: {
    backgroundColor: '#0055a5',
    padding: 15,
    borderRadius: 5,
    alignSelf: 'center',
  },
  viewAllButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  ctaSection: {
    padding: 20,
    backgroundColor: '#0055a5',
    marginVertical: 10,
    alignItems: 'center',
  },
  ctaText: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 24,
  },
  ctaButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
  },
  ctaButton: {
    backgroundColor: '#f57f29',
    padding: 15,
    borderRadius: 5,
    minWidth: 120,
  },
  ctaButtonSecondary: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: 'white',
  },
  ctaButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
  ctaButtonSecondaryText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
  quickNav: {
    padding: 20,
    backgroundColor: 'white',
    marginVertical: 10,
  },
  quickNavTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0055a5',
    marginBottom: 15,
    textAlign: 'center',
  },
  quickNavGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickNavItem: {
    width: '48%',
    backgroundColor: '#e6f0f7',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  quickNavIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  quickNavText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0055a5',
    textAlign: 'center',
  },
});

export default HomeScreen;