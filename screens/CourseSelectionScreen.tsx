import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { sixMonthCourses, sixWeekCourses } from '../data/courses';

const CourseSelectionScreen: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const [total, setTotal] = useState(0);

  const toggleCourseSelection = (courseId: string, price: number, isSelected: boolean) => {
    if (isSelected) {
      setSelectedCourses(selectedCourses.filter(id => id !== courseId));
      setTotal(total - price);
    } else {
      setSelectedCourses([...selectedCourses, courseId]);
      setTotal(total + price);
    }
  };

  const calculateDiscount = () => {
    const count = selectedCourses.length;
    if (count === 2) return 0.05;
    if (count === 3) return 0.1;
    if (count > 3) return 0.15;
    return 0;
  };

  const calculateTotal = () => {
    const discount = calculateDiscount();
    const discountedTotal = total - (total * discount);
    const vat = discountedTotal * 0.15;
    return discountedTotal + vat;
  };

  const handleCalculate = () => {
    if (!name || !phone || !email) {
      Alert.alert('Error', 'Please fill in all your personal information before calculating fees.');
      return;
    }

    if (selectedCourses.length === 0) {
      Alert.alert('Error', 'Please select at least one course.');
      return;
    }

    const finalTotal = calculateTotal();
    Alert.alert('Total Fees', `Total Fee (incl. VAT): R${finalTotal.toFixed(2)}`);
  };

  const handleEnroll = () => {
    if (selectedCourses.length === 0) {
      Alert.alert('Error', 'Please select at least one course before enrolling.');
      return;
    }

    Alert.alert('Enrollment', 'Enrollment functionality would be implemented here. This would typically redirect to a payment gateway or enrollment form.');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Course Selection & Fee Calculator</Text>
        <Text style={styles.subtitle}>
          Select your desired courses below to calculate your total fees. Discounts are automatically applied for multiple courses.
        </Text>
      </View>

      <View style={styles.formSection}>
        <Text style={styles.sectionTitle}>Your Information</Text>
        <TextInput
          style={styles.input}
          placeholder="Full Name"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Phone Number"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />
        <TextInput
          style={styles.input}
          placeholder="Email Address"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>

      <View style={styles.coursesSection}>
        <Text style={styles.sectionTitle}>Six-Month Courses (R1500 each)</Text>
        {sixMonthCourses.map((course) => {
          const isSelected = selectedCourses.includes(course.id);
          return (
            <TouchableOpacity
              key={course.id}
              style={[styles.courseItem, isSelected && styles.courseItemSelected]}
              onPress={() => toggleCourseSelection(course.id, course.price, isSelected)}
            >
              <View style={styles.courseCheckbox}>
                <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
                  {isSelected && <Text style={styles.checkmark}>✓</Text>}
                </View>
              </View>
              <View style={styles.courseInfo}>
                <Text style={styles.courseName}>{course.title}</Text>
                <Text style={styles.coursePrice}>R{course.price}</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.coursesSection}>
        <Text style={styles.sectionTitle}>Six-Week Courses (R750 each)</Text>
        {sixWeekCourses.map((course) => {
          const isSelected = selectedCourses.includes(course.id);
          return (
            <TouchableOpacity
              key={course.id}
              style={[styles.courseItem, isSelected && styles.courseItemSelected]}
              onPress={() => toggleCourseSelection(course.id, course.price, isSelected)}
            >
              <View style={styles.courseCheckbox}>
                <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
                  {isSelected && <Text style={styles.checkmark}>✓</Text>}
                </View>
              </View>
              <View style={styles.courseInfo}>
                <Text style={styles.courseName}>{course.title}</Text>
                <Text style={styles.coursePrice}>R{course.price}</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      <TouchableOpacity style={styles.calculateButton} onPress={handleCalculate}>
        <Text style={styles.calculateButtonText}>Calculate Total Fees</Text>
      </TouchableOpacity>

      {selectedCourses.length > 0 && (
        <View style={styles.resultsSection}>
          <Text style={styles.resultsTitle}>Fee Calculation</Text>
          <View style={styles.feeBreakdown}>
            <View style={styles.feeRow}>
              <Text style={styles.feeLabel}>Subtotal:</Text>
              <Text style={styles.feeValue}>R{total.toFixed(2)}</Text>
            </View>
            {calculateDiscount() > 0 && (
              <View style={styles.feeRow}>
                <Text style={styles.feeLabel}>Discount ({calculateDiscount() * 100}%):</Text>
                <Text style={[styles.feeValue, styles.discount]}>-R{(total * calculateDiscount()).toFixed(2)}</Text>
              </View>
            )}
            <View style={styles.feeRow}>
              <Text style={styles.feeLabel}>VAT (15%):</Text>
              <Text style={styles.feeValue}>R{(total * 0.15).toFixed(2)}</Text>
            </View>
            <View style={[styles.feeRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total Fee:</Text>
              <Text style={styles.totalValue}>R{calculateTotal().toFixed(2)}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.enrollButton} onPress={handleEnroll}>
            <Text style={styles.enrollButtonText}>Proceed to Enrollment</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.discountInfo}>
        <Text style={styles.discountTitle}>Discount Information</Text>
        <Text style={styles.discountText}>
          We offer discounts for multiple course enrollments to make our programs more accessible:
        </Text>
        <View style={styles.discountGrid}>
          <View style={styles.discountCard}>
            <Text style={styles.discountPercent}>5%</Text>
            <Text style={styles.discountDesc}>Discount for 2 courses</Text>
          </View>
          <View style={styles.discountCard}>
            <Text style={styles.discountPercent}>10%</Text>
            <Text style={styles.discountDesc}>Discount for 3 courses</Text>
          </View>
          <View style={styles.discountCard}>
            <Text style={styles.discountPercent}>15%</Text>
            <Text style={styles.discountDesc}>Discount for 4+ courses</Text>
          </View>
        </View>
        <Text style={styles.discountNote}>
          All fees include 15% VAT. Discounts are applied before VAT calculation.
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
  formSection: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 8,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0055a5',
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  coursesSection: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 8,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  courseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 5,
    marginBottom: 10,
  },
  courseItemSelected: {
    backgroundColor: '#e6f0f7',
    borderLeftWidth: 4,
    borderLeftColor: '#0055a5',
  },
  courseCheckbox: {
    marginRight: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#0055a5',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    backgroundColor: '#0055a5',
  },
  checkmark: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  courseInfo: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  courseName: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  coursePrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#f57f29',
  },
  calculateButton: {
    backgroundColor: '#f57f29',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 20,
  },
  calculateButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  resultsSection: {
    backgroundColor: '#e6f0f7',
    padding: 20,
    borderRadius: 8,
    marginBottom: 20,
  },
  resultsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0055a5',
    marginBottom: 15,
    textAlign: 'center',
  },
  feeBreakdown: {
    marginBottom: 20,
  },
  feeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  totalRow: {
    borderTopWidth: 2,
    borderTopColor: '#0055a5',
    marginTop: 10,
    paddingTop: 15,
  },
  feeLabel: {
    fontSize: 16,
    color: '#333',
  },
  feeValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  discount: {
    color: '#28a745',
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
  },
  enrollButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  discountInfo: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 8,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  discountTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0055a5',
    marginBottom: 15,
    textAlign: 'center',
  },
  discountText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
    lineHeight: 24,
  },
  discountGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  discountCard: {
    width: '100%',
    backgroundColor: '#e6f0f7',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    alignItems: 'center',
  },
  discountPercent: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0055a5',
    marginBottom: 5,
  },
  discountDesc: {
    fontSize: 14,
    color: '#333',
    textAlign: 'center',
  },
  discountNote: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default CourseSelectionScreen;