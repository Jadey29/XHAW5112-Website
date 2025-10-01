import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, StyleSheet, Linking, Alert } from 'react-native';

const ContactScreen: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    if (!name || !email || !subject || !message) {
      Alert.alert('Error', 'Please fill in all required fields.');
      return;
    }

    // Here you would typically send the form data to a server
    Alert.alert('Thank You', 'Your message has been sent. We will get back to you soon.');
    setName('');
    setEmail('');
    setPhone('');
    setSubject('');
    setMessage('');
  };

  const openMap = () => {
    const address = '123 Main Street, Johannesburg, South Africa';
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
    Linking.openURL(url).catch(err => Alert.alert('Error', 'Could not open maps.'));
  };

  const callPhone = () => {
    Linking.openURL('tel:+27111234567').catch(err => Alert.alert('Error', 'Could not make a call.'));
  };

  const sendEmail = () => {
    Linking.openURL('mailto:info@empoweringthenation.org.za').catch(err => Alert.alert('Error', 'Could not open email client.'));
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Contact Us</Text>
        <Text style={styles.subtitle}>
          We're here to answer any questions you may have about our courses, enrollment process, or anything else.
        </Text>
      </View>

      <View style={styles.contactInfo}>
        <Text style={styles.sectionTitle}>Contact Information</Text>
        
        <TouchableOpacity style={styles.contactItem} onPress={openMap}>
          <Text style={styles.contactIcon}>📍</Text>
          <View style={styles.contactDetails}>
            <Text style={styles.contactType}>Address</Text>
            <Text style={styles.contactValue}>123 Main Street, Johannesburg, South Africa</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.contactItem} onPress={callPhone}>
          <Text style={styles.contactIcon}>📞</Text>
          <View style={styles.contactDetails}>
            <Text style={styles.contactType}>Phone</Text>
            <Text style={styles.contactValue}>+27 11 123 4567</Text>
            <Text style={styles.contactValue}>+27 82 123 4567 (Mobile)</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.contactItem} onPress={sendEmail}>
          <Text style={styles.contactIcon}>📧</Text>
          <View style={styles.contactDetails}>
            <Text style={styles.contactType}>Email</Text>
            <Text style={styles.contactValue}>info@empoweringthenation.org.za</Text>
            <Text style={styles.contactValue}>admissions@empoweringthenation.org.za</Text>
          </View>
        </TouchableOpacity>

        <View style={styles.contactItem}>
          <Text style={styles.contactIcon}>🕒</Text>
          <View style={styles.contactDetails}>
            <Text style={styles.contactType}>Office Hours</Text>
            <Text style={styles.contactValue}>Monday - Friday: 8:00 AM - 5:00 PM</Text>
            <Text style={styles.contactValue}>Saturday: 9:00 AM - 1:00 PM</Text>
            <Text style={styles.contactValue}>Sunday: Closed</Text>
          </View>
        </View>
      </View>

      <View style={styles.formSection}>
        <Text style={styles.sectionTitle}>Send Us a Message</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Full Name *"
          value={name}
          onChangeText={setName}
        />
        
        <TextInput
          style={styles.input}
          placeholder="Email Address *"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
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
          placeholder="Subject *"
          value={subject}
          onChangeText={setSubject}
        />
        
        <TextInput
          style={[styles.input, styles.messageInput]}
          placeholder="Your Message *"
          value={message}
          onChangeText={setMessage}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />
        
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Send Message</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.mapSection}>
        <Text style={styles.sectionTitle}>Find Us</Text>
        <Text style={styles.mapDescription}>
          Visit our campus or training centers. See the map below for directions.
        </Text>
        <View style={styles.mapPlaceholder}>
          <Text style={styles.mapPlaceholderText}>Map would be displayed here</Text>
          <Text style={styles.mapPlaceholderSubtext}>Google Maps integration</Text>
        </View>
      </View>

      <View style={styles.faqSection}>
        <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
        
        <View style={styles.faqItem}>
          <Text style={styles.faqQuestion}>How do I enroll in a course?</Text>
          <Text style={styles.faqAnswer}>
            You can enroll in our courses by visiting our Course Selection page, choosing your desired courses, and following the enrollment process. 
            Alternatively, you can visit our campus during office hours or contact us for assistance.
          </Text>
        </View>
        
        <View style={styles.faqItem}>
          <Text style={styles.faqQuestion}>What payment methods do you accept?</Text>
          <Text style={styles.faqAnswer}>
            We accept various payment methods including cash, bank transfers, and credit/debit cards. 
            We also offer payment plans for certain courses.
          </Text>
        </View>
        
        <View style={styles.faqItem}>
          <Text style={styles.faqQuestion}>Do you offer any financial assistance?</Text>
          <Text style={styles.faqAnswer}>
            Yes, we offer financial assistance and scholarships for eligible students. 
            Please contact our admissions office for more information about available options and eligibility criteria.
          </Text>
        </View>
        
        <View style={styles.faqItem}>
          <Text style={styles.faqQuestion}>Can I visit the campus before enrolling?</Text>
          <Text style={styles.faqAnswer}>
            Absolutely! We encourage prospective students to visit our campus. 
            Please contact us to schedule a campus tour at your convenience.
          </Text>
        </View>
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
  contactInfo: {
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
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0055a5',
    marginBottom: 20,
    textAlign: 'center',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#e6f0f7',
    borderRadius: 8,
  },
  contactIcon: {
    fontSize: 24,
    marginRight: 15,
    marginTop: 2,
  },
  contactDetails: {
    flex: 1,
  },
  contactType: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0055a5',
    marginBottom: 5,
  },
  contactValue: {
    fontSize: 14,
    color: '#333',
    marginBottom: 2,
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
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  messageInput: {
    height: 100,
  },
  submitButton: {
    backgroundColor: '#0055a5',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
  },
  submitButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  mapSection: {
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
  mapDescription: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginBottom: 15,
    lineHeight: 24,
  },
  mapPlaceholder: {
    height: 200,
    backgroundColor: '#e6f0f7',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapPlaceholderText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0055a5',
    marginBottom: 5,
  },
  mapPlaceholderSubtext: {
    fontSize: 14,
    color: '#333',
  },
  faqSection: {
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
  faqItem: {
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
  },
  faqQuestion: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0055a5',
    marginBottom: 10,
  },
  faqAnswer: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
});

export default ContactScreen;