import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';

// Import all screens
import HomeScreen from '../screens/HomeScreen';
import SixMonthCoursesScreen from '../screens/SixMonthCoursesScreen';
import SixWeekCoursesScreen from '../screens/SixWeekCoursesScreen';
import CourseSelectionScreen from '../screens/CourseSelectionScreen';
import FeeCalculationResultsScreen from '../screens/FeeCalculationResultsScreen';
import ContactScreen from '../screens/ContactScreen';

// Six-month course screens
import FirstAidCourseScreen from '../screens/FirstAidCourseScreen';
import SewingCourseScreen from '../screens/SewingCourseScreen';
import LandscapingCourseScreen from '../screens/LandscapingCourseScreen';
import LifeSkillsCourseScreen from '../screens/LifeSkillsCourseScreen';

// Six-week course screens
import ChildMindingCourseScreen from '../screens/ChildMindingSixWeekScreen';
import CookingCourseScreen from '../screens/CookingSixWeekScreen';
import GardenMaintenanceCourseScreen from '../screens/GardenMaintenanceSixWeekScreen';

// Import the type
import { RootStackParamList } from '../types/navigation';

const Stack = createStackNavigator<RootStackParamList>();

const Navigation = () => {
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
        {/* Main Screens */}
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

        {/* Six-Month Course Detail Screens */}
        <Stack.Screen 
          name="FirstAidCourse" 
          component={FirstAidCourseScreen} 
          options={{ title: 'First Aid Training' }}
        />
        <Stack.Screen 
          name="SewingCourse" 
          component={SewingCourseScreen} 
          options={{ title: 'Sewing Training' }}
        />
        <Stack.Screen 
          name="LandscapingCourse" 
          component={LandscapingCourseScreen} 
          options={{ title: 'Landscaping Training' }}
        />
        <Stack.Screen 
          name="LifeSkillsCourse" 
          component={LifeSkillsCourseScreen} 
          options={{ title: 'Life Skills Training' }}
        />

        {/* Six-Week Course Detail Screens */}
        <Stack.Screen 
          name="ChildMindingCourse" 
          component={ChildMindingCourseScreen} 
          options={{ title: 'Child Minding Training' }}
        />
        <Stack.Screen 
          name="CookingCourse" 
          component={CookingCourseScreen} 
          options={{ title: 'Cooking Training' }}
        />
        <Stack.Screen 
          name="GardenMaintenanceCourse" 
          component={GardenMaintenanceCourseScreen} 
          options={{ title: 'Garden Maintenance Training' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;