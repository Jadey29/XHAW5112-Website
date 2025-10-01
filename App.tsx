// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Import screens
import HomeScreen from './screens/HomeScreen';
import SixMonthCoursesScreen from './screens/SixMonthCoursesScreen';
import SixWeekCoursesScreen from './screens/SixWeekCoursesScreen';
import CourseSelectionScreen from './screens/CourseSelectionScreen';
import FeeCalculationResultsScreen from './screens/FeeCalculationResultsScreen';
import ContactScreen from './screens/ContactScreen';
import CourseDetailScreen from './screens/CourseDetailScreen';

// Import types
import { RootStackParamList } from './types/navigation';

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#0055a5',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: 'Empowering the Nation' }}
        />
        <Stack.Screen 
          name="SixMonthCourses" 
          component={SixMonthCoursesScreen} 
          options={{ title: 'Six-Month Courses' }}
        />
        <Stack.Screen 
          name="SixWeekCourses" 
          component={SixWeekCoursesScreen} 
          options={{ title: 'Six-Week Courses' }}
        />
        <Stack.Screen 
          name="CourseSelection" 
          component={CourseSelectionScreen} 
          options={{ title: 'Course Selection' }}
        />
        <Stack.Screen 
          name="FeeCalculationResults" 
          component={FeeCalculationResultsScreen} 
          options={{ title: 'Fee Calculation' }}
        />
        <Stack.Screen 
          name="Contact" 
          component={ContactScreen} 
          options={{ title: 'Contact Us' }}
        />
        <Stack.Screen 
          name="CourseDetail" 
          component={CourseDetailScreen} 
          options={{ title: 'Course Details' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}