import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

// Define the navigation type locally since we can't import from '../types/navigation'
type RootStackParamList = {
  FeeCalculationResults: {
    personalInfo: {
      name: string;
      phone: string;
      email: string;
    };
    selectedCourses: Array<{
      id: string;
      name: string;
      price: number;
    }>;
    subtotal: number;
    discount: number;
    discountAmount: number;
    discountedSubtotal: number;
    vatAmount: number;
    total: number;
  };
  // Add other screens that you navigate to
};

type FeeCalculationResultsScreenRouteProp = RouteProp<RootStackParamList, 'FeeCalculationResults'>;
type FeeCalculationResultsScreenNavigationProp = StackNavigationProp<RootStackParamList>;

interface Props {
  route: FeeCalculationResultsScreenRouteProp;
  navigation: FeeCalculationResultsScreenNavigationProp;
}

const FeeCalculationResultsScreen: React.FC<Props> = ({ route, navigation }) => {
  const {
    personalInfo,
    selectedCourses,
    subtotal,
    discount,
    discountAmount,
    discountedSubtotal,
    vatAmount,
    total
  } = route.params;

  const handleEnroll = () => {
    // This would typically navigate to a payment gateway or enrollment form
    Alert.alert('Enrollment', 'Enrollment functionality would be implemented here.');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Fee Calculation Results</Text>
        
        <View style={styles.personalInfoSection}>
          <Text style={styles.sectionTitle}>Personal Information</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Name:</Text>
            <Text style={styles.infoValue}>{personalInfo.name}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Phone:</Text>
            <Text style={styles.infoValue}>{personalInfo.phone}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Email:</Text>
            <Text style={styles.infoValue}>{personalInfo.email}</Text>
          </View>
        </View>
        
        <View style={styles.coursesSection}>
          <Text style={styles.sectionTitle}>Selected Courses</Text>
          {selectedCourses.map((course: { id: string; name: string; price: number }) => (
            <View key={course.id} style={styles.courseRow}>
              <Text style={styles.courseName}>{course.name}</Text>
              <Text style={styles.coursePrice}>R{course.price.toFixed(2)}</Text>
            </View>
          ))}
        </View>
        
        <View style={styles.calculationSection}>
          <Text style={styles.sectionTitle}>Fee Breakdown</Text>
          
          <View style={styles.calculationRow}>
            <Text style={styles.calculationLabel}>Subtotal</Text>
            <Text style={styles.calculationValue}>R{subtotal.toFixed(2)}</Text>
          </View>
          
          {discount > 0 && (
            <>
              <View style={[styles.calculationRow, styles.discountRow]}>
                <Text style={styles.calculationLabel}>Discount ({discount * 100}%)</Text>
                <Text style={[styles.calculationValue, styles.discountValue]}>-R{discountAmount.toFixed(2)}</Text>
              </View>
              
              <View style={styles.calculationRow}>
                <Text style={styles.calculationLabel}>Discounted Subtotal</Text>
                <Text style={styles.calculationValue}>R{discountedSubtotal.toFixed(2)}</Text>
              </View>
            </>
          )}
          
          <View style={styles.calculationRow}>
            <Text style={styles.calculationLabel}>VAT (15%)</Text>
            <Text style={styles.calculationValue}>R{vatAmount.toFixed(2)}</Text>
          </View>
          
          <View style={[styles.calculationRow, styles.totalRow]}>
            <Text style={styles.totalLabel}>Total Fee</Text>
            <Text style={styles.totalValue}>R{total.toFixed(2)}</Text>
          </View>
        </View>
        
        <TouchableOpacity style={styles.enrollButton} onPress={handleEnroll}>
          <Text style={styles.enrollButtonText}>Proceed to Enrollment</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>Back to Course Selection</Text>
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
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0055a5',
    marginBottom: 30,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0055a5',
    marginBottom: 15,
    paddingBottom: 10,
    borderBottomWidth: 2,
    borderBottomColor: '#f57f29',
  },
  personalInfoSection: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  infoValue: {
    fontSize: 16,
    color: '#666',
  },
  coursesSection: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  courseRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  courseName: {
    fontSize: 16,
    color: '#333',
  },
  coursePrice: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f57f29',
  },
  calculationSection: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    marginBottom: 30,
    shadowColor: '##000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  calculationRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  calculationLabel: {
    fontSize: 16,
    color: '#333',
  },
  calculationValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  discountRow: {
    backgroundColor: '#fff9e6',
  },
  discountValue: {
    color: '#f57f29',
  },
  totalRow: {
    borderTopWidth: 2,
    borderTopColor: '#0055a5',
    marginTop: 10,
    paddingTop: 15,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0055a5',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0055a5',
  },
  enrollButton: {
    backgroundColor: '#0055a5',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 15,
  },
  enrollButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  backButton: {
    backgroundColor: 'transparent',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#0055a5',
  },
  backButtonText: {
    color: '#0055a5',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default FeeCalculationResultsScreen;