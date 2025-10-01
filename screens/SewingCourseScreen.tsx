import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// Define the type for your navigation parameters
type RootStackParamList = {
  CourseSelection: undefined;
  // Add other screens here as needed
};

// Since we can't import from '../types/navigation', we'll define it locally
type SewingCourseScreenNavigationProp = {
  navigate: (screen: keyof RootStackParamList) => void;
};

const SewingCourseScreen: React.FC = () => {
  const navigation = useNavigation<SewingCourseScreenNavigationProp>();

  const handleEnroll = () => {
    navigation.navigate('CourseSelection');
  };

  return (
    <ScrollView style={styles.container}>
      <Image 
        source={{ uri: '../assets/images/sewing-course.jpg' }} 
        style={styles.heroImage}
        resizeMode="cover"
      />
      
      <View style={styles.content}>
        <Text style={styles.title}>Sewing Training Program</Text>
        <Text style={styles.price}>R1500</Text>
        
        <Text style={styles.sectionTitle}>Program Overview</Text>
        <Text style={styles.description}>
          Our Sewing Training Program offers a comprehensive series of classes designed for all skill levels, from beginners to advanced sewers. 
          Whether you're looking to learn the basics, enhance your skills, or master advanced techniques, our program provides hands-on instruction and practical experience to help you achieve your sewing goals.
        </Text>

        <Text style={styles.sectionTitle}>Course Highlights</Text>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>1. Introduction to Sewing: Basics and Beyond</Text>
          <Text style={styles.highlightText}>Perfect for beginners who want to start sewing from scratch.</Text>
          <Text style={styles.highlightItem}>• Overview of sewing machines and tools.</Text>
          <Text style={styles.highlightItem}>• Basic sewing techniques: stitching, hemming, and seaming.</Text>
          <Text style={styles.highlightItem}>• Introduction to different fabrics and patterns.</Text>
          <Text style={styles.highlightItem}>• Simple projects such as tote bags or pillowcases.</Text>
          <Text style={styles.projectLabel}>Hands-On Project:</Text>
          <Text style={styles.projectText}>Develop a basic sewing project using fundamental techniques.</Text>
          <Text style={styles.audienceLabel}>Who Should Enroll:</Text>
          <Text style={styles.audienceText}>Beginners who want to build a strong foundation in sewing and gain confidence with their sewing machine.</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>2. Sewing Techniques for Intermediate Learners</Text>
          <Text style={styles.highlightText}>Build on your basic skills with more complex projects.</Text>
          <Text style={styles.highlightItem}>• Advanced stitching techniques: zippers, buttonholes, and pockets.</Text>
          <Text style={styles.highlightItem}>• Working with patterns and fitting garments.</Text>
          <Text style={styles.highlightItem}>• Introduction to sewing with specialty fabrics.</Text>
          <Text style={styles.highlightItem}>• Projects include simple garments or accessories like skirts or aprons.</Text>
          <Text style={styles.projectLabel}>Hands-On Project:</Text>
          <Text style={styles.projectText}>Create a garment or accessory using intermediate techniques.</Text>
          <Text style={styles.audienceLabel}>Who Should Enroll:</Text>
          <Text style={styles.audienceText}>Individuals who have basic sewing knowledge and want to expand their skills and tackle intermediate projects.</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>3. Advanced Sewing Techniques and Custom Fit</Text>
          <Text style={styles.highlightText}>Refine your skills and create professional-quality garments.</Text>
          <Text style={styles.highlightItem}>• Tailoring and custom fitting techniques.</Text>
          <Text style={styles.highlightItem}>• Advanced garment construction, including linings and facings.</Text>
          <Text style={styles.highlightItem}>• Techniques for working with complex fabrics like silk and leather.</Text>
          <Text style={styles.highlightItem}>• Projects include tailored jackets, fitted dresses, or custom-fit pants.</Text>
          <Text style={styles.projectLabel}>Hands-On Project:</Text>
          <Text style={styles.projectText}>Create a professionally tailored garment with custom fitting.</Text>
          <Text style={styles.audienceLabel}>Who Should Enroll:</Text>
          <Text style={styles.audienceText}>Experienced sewers looking to enhance their skills and create high-quality, custom-fit garments.</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>4. Creative Sewing Projects: Accessories and Home Décor</Text>
          <Text style={styles.highlightText}>Explore your creativity with unique sewing projects.</Text>
          <Text style={styles.highlightItem}>• Creating accessories like handbags, scarves, and hats.</Text>
          <Text style={styles.highlightItem}>• Sewing home décor items such as cushions, curtains, and table runners.</Text>
          <Text style={styles.highlightItem}>• Techniques for embellishing and personalizing your projects.</Text>
          <Text style={styles.highlightItem}>• Opportunities to develop your own designs and ideas.</Text>
          <Text style={styles.projectLabel}>Hands-On Project:</Text>
          <Text style={styles.projectText}>Design and create a unique accessory or home décor item.</Text>
          <Text style={styles.audienceLabel}>Who Should Enroll:</Text>
          <Text style={styles.audienceText}>Seamstresses interested in applying their skills to creative projects and adding a personal touch to their home and wardrobe.</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>5. Sewing for Sustainability: Upcycling and Repair</Text>
          <Text style={styles.highlightText}>Learn sustainable sewing practices and give new life to old garments.</Text>
          <Text style={styles.highlightItem}>• Techniques for repairing and altering garments.</Text>
          <Text style={styles.highlightItem}>• Upcycling old clothes into new fashion pieces.</Text>
          <Text style={styles.highlightItem}>• Using scraps and remnants creatively.</Text>
          <Text style={styles.highlightItem}>• Projects include repurposing old jeans into new bags or turning fabric scraps into quilts.</Text>
          <Text style={styles.projectLabel}>Hands-On Project:</Text>
          <Text style={styles.projectText}>Transform an old garment into a new fashion piece through upcycling.</Text>
          <Text style={styles.audienceLabel}>Who Should Enroll:</Text>
          <Text style={styles.audienceText}>Those interested in sustainable fashion, eco-friendly practices, and creative repurposing of existing materials.</Text>
        </View>
        
        <View style={styles.highlight}>
          <Text style={styles.highlightTitle}>6. Specialty Sewing: Quilting and Embroidery</Text>
          <Text style={styles.highlightText}>Dive into specialized sewing techniques with a focus on quilting and embroidery.</Text>
          <Text style={styles.highlightItem}>• Basic and advanced quilting techniques: piecing, layering, and binding.</Text>
          <Text style={styles.highlightItem}>• Introduction to embroidery: hand and machine embroidery techniques.</Text>
          <Text style={styles.highlightItem}>• Creating intricate designs and patterns.</Text>
          <Text style={styles.highlightItem}>• Projects include quilted blankets, embroidered artworks, or personalized gifts.</Text>
          <Text style={styles.projectLabel}>Hands-On Project:</Text>
          <Text style={styles.projectText}>Complete a quilted or embroidered project showcasing specialized techniques.</Text>
          <Text style={styles.audienceLabel}>Who Should Enroll:</Text>
          <Text style={styles.audienceText}>Sewers interested in exploring specialized areas of sewing and creating detailed, artistic projects.</Text>
        </View>

        <Text style={styles.sectionTitle}>Why Choose Our Sewing Program</Text>
        <View style={styles.benefitsGrid}>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>🧵</Text>
            <Text style={styles.benefitTitle}>Expert Instructors</Text>
            <Text style={styles.benefitText}>Learn from experienced sewers with years of industry knowledge.</Text>
          </View>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>🔄</Text>
            <Text style={styles.benefitTitle}>Hands-On Learning</Text>
            <Text style={styles.benefitText}>Gain practical experience through projects tailored to your skill level.</Text>
          </View>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>📅</Text>
            <Text style={styles.benefitTitle}>Flexible Schedule</Text>
            <Text style={styles.benefitText}>Options for evening and weekend classes to fit your busy lifestyle.</Text>
          </View>
          <View style={styles.benefitCard}>
            <Text style={styles.benefitIcon}>🏠</Text>
            <Text style={styles.benefitTitle}>Take Home Projects</Text>
            <Text style={styles.benefitText}>Keep all the projects you create during the course.</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Who Should Enroll</Text>
        <Text style={styles.description}>
          This program is ideal for anyone interested in learning to sew, from complete beginners to experienced sewers looking to refine their skills. Whether you want to create your own clothes, start a small business, or simply enjoy a creative hobby, our program will provide the skills and confidence you need.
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
  projectLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0055a5',
    marginTop: 10,
    marginBottom: 5,
  },
  projectText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 10,
    fontStyle: 'italic',
  },
  audienceLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0055a5',
    marginTop: 5,
    marginBottom: 5,
  },
  audienceText: {
    fontSize: 14,
    color: '#333',
    fontStyle: 'italic',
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

export default SewingCourseScreen;