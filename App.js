import React, {useEffect, useState} from 'react';
import {NavigationContainer, useNavigation} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Splash from './src/Screens/Splash';
import Login from './src/Screens/Login';
import Otp from './src/Screens/Otp';
import Home from './src/Screens/Student/Home';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Profile from './src/Screens/Student/Profile';
import About from './src/Screens/Student/AboutUs';
import Terms from './src/Screens/Student/Terms';
import PrivacyPolicy from './src/Screens/Student/PrivacyPolicy';
import Help from './src/Screens/Student/Help';
import Icon from 'react-native-vector-icons/Ionicons';
import ProfileEdit from './src/Screens/Student/ProfileEdit';
import messaging from '@react-native-firebase/messaging';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Platform, PermissionsAndroid} from 'react-native';
import StudentHome from './src/Screens/Student/StudentHome';
import StudentNotifications from './src/Screens/Student/StudentNotifications';
import EmployeeDetails from './src/Screens/Student/EmployeeDetails';
import ChatScreen from './src/Screens/Student/ChatScreen';
import Categories from './src/Screens/Student/Categories';
import Connections from './src/Screens/Student/Connections';
import Messages from './src/Screens/Student/Messages';
import CategoryDetails from './src/Screens/Student/CategoryDetails';
import EmployeeHome from './src/Employee/EmployeeHome';
import EmployeeRequest from './src/Employee/EmployeeRequest';
import EmployeeConnections from './src/Employee/EmployeeConnections';
import EmployeeMessages from './src/Employee/EmployeeMessages';
import EmployeeProfile from './src/Employee/EmployeeProfile';
import EmployeeNotifications from './src/Employee/EmployeeNotifications';
import EmployeeAbout from './src/Employee/EmployeAboutUs';
import EmployeeTerms from './src/Employee/EmployeeTerms';
import EmployeeHelp from './src/Employee/EmployeeHelp';
import EmployeePrivacyPolicy from './src/Employee/EmployeePolicy';
import EmployeeProfileEdit from './src/Employee/EmployeeEditProfile';
import EmployeeChatScreen from './src/Employee/EmployeeChatScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const BottomTabNavigator = ({route}) => {
  const {selectedRole} = route.params || {};

  /* ================================
   STUDENT BOTTOM TABS
================================ */

  if (selectedRole === 'USER') {
    return (
      <Tab.Navigator
        screenOptions={({route}) => ({
          headerShown: false,
          tabBarActiveTintColor: '#2563EB',
          tabBarInactiveTintColor: '#94A3B8',
          tabBarStyle: {
            height: 70,
            paddingBottom: 8,
            paddingTop: 8,
            backgroundColor: '#fff',
            borderTopWidth: 1,
            borderTopColor: '#E2E8F0',
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
          },
          tabBarIcon: ({focused, color}) => {
            let iconName;
            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Categories') {
              iconName = focused ? 'grid' : 'grid-outline';
            } else if (route.name === 'Connections') {
              iconName = focused ? 'people' : 'people-outline';
            } else if (route.name === 'Messages') {
              iconName = focused ? 'chatbubble' : 'chatbubble-outline';
            } else if (route.name === 'Profile') {
              iconName = focused ? 'person' : 'person-outline';
            }
            return <Icon name={iconName} size={22} color={color} />;
          },
        })}>
        <Tab.Screen name="Home" component={StudentHome} />
        <Tab.Screen name="Categories" component={Categories} />
        <Tab.Screen name="Connections" component={Connections} />
        <Tab.Screen name="Messages" component={Messages} />
        <Tab.Screen name="Profile" component={Profile} />
      </Tab.Navigator>
    );
  }

  /* ================================
   EMPLOYEE BOTTOM TABS
================================ */

  if (selectedRole === 'JOB_PERSON') {
    return (
      <Tab.Navigator
        screenOptions={({route}) => ({
          headerShown: false,
          tabBarActiveTintColor: '#2563EB',
          tabBarInactiveTintColor: '#94A3B8',
          tabBarStyle: {
            height: 70,
            paddingBottom: 8,
            paddingTop: 8,
            backgroundColor: '#fff',
            borderTopWidth: 1,
            borderTopColor: '#E2E8F0',
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
          },
          tabBarIcon: ({focused, color}) => {
            let iconName;
            if (route.name === 'Home') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Requests') {
              iconName = focused ? 'person-add' : 'person-add-outline';
            } else if (route.name === 'Messages') {
              iconName = focused ? 'chatbubble' : 'chatbubble-outline';
            } else if (route.name === 'Connections') {
              iconName = focused ? 'people' : 'people-outline';
            } else if (route.name === 'Profile') {
              iconName = focused ? 'person' : 'person-outline';
            }
            return <Icon name={iconName} size={22} color={color} />;
          },
        })}>
        <Tab.Screen name="Home" component={EmployeeHome} />
        <Tab.Screen name="Requests" component={EmployeeRequest} />
        <Tab.Screen name="Messages" component={EmployeeMessages} />
        <Tab.Screen name="Connections" component={EmployeeConnections} />
        <Tab.Screen name="Profile" component={EmployeeProfile} />
      </Tab.Navigator>
    );
  }

  return null;
};

const requestNotificationPermission = async () => {
  try {
    if (Platform.OS === 'android' && Platform.Version >= 33) {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    if (Platform.OS === 'ios') {
      const authStatus = await messaging().requestPermission();
      return (
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL
      );
    }
    return true;
  } catch (error) {
    console.log('Permission error:', error);
    return false;
  }
};

const saveFCMTokenToStorage = async () => {
  try {
    const hasPermission = await requestNotificationPermission();
    if (!hasPermission) {
      console.log('Notification permission not granted');
      return;
    }
    await messaging().registerDeviceForRemoteMessages();
    const fcmToken = await messaging().getToken();
    if (fcmToken) {
      await AsyncStorage.setItem('fcmToken', fcmToken);
      console.log('FCM TOKEN SAVED:', fcmToken);
    } else {
      console.log('Failed to get FCM token');
    }
  } catch (error) {
    console.log('Error saving FCM token:', error);
  }
};

messaging().setBackgroundMessageHandler(async remoteMessage => {
  console.log('Message handled in the background!', remoteMessage);
});

const StackScreenNavigator = () => {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    saveFCMTokenToStorage();
  }, []);

  useEffect(() => {
    const unsubscribe = messaging().onTokenRefresh(async newToken => {
      await AsyncStorage.setItem('fcmToken', newToken);
    });
    return unsubscribe;
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        {showSplash && (
          <Stack.Screen
            name="Splash"
            component={Splash}
            options={{animation: 'slide_from_right'}}
          />
        )}

        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Otp" component={Otp} />
        <Stack.Screen name="MainTabs" component={BottomTabNavigator} />

        {/* ── Student screens ──────────────────────────────────────────── */}
        <Stack.Screen name="Home" component={StudentHome} />
        <Stack.Screen name="Profile" component={Profile} />
        <Stack.Screen name="AboutUs" component={About} />
        <Stack.Screen name="Terms" component={Terms} />
        <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
        <Stack.Screen name="Help" component={Help} />
        <Stack.Screen name="ProfileEdit" component={ProfileEdit} />
        {/* ✅ USER profile incomplete → goes here */}
        <Stack.Screen name="ProfileSetup" component={ProfileEdit} />
        <Stack.Screen
          name="StudentNotifications"
          component={StudentNotifications}
        />
        <Stack.Screen name="EmployeeDetails" component={EmployeeDetails} />
        <Stack.Screen name="ChatScreen" component={ChatScreen} />
        <Stack.Screen name="Categories" component={Categories} />
        <Stack.Screen name="Connections" component={Connections} />
        <Stack.Screen name="Messages" component={Messages} />
        <Stack.Screen name="CategoryDetails" component={CategoryDetails} />

        {/* ── Employee screens ─────────────────────────────────────────── */}
        <Stack.Screen name="EmployeeHome" component={EmployeeHome} />
        <Stack.Screen name="EmployeeRequests" component={EmployeeRequest} />
        <Stack.Screen
          name="EmployeeConnections"
          component={EmployeeConnections}
        />
        <Stack.Screen name="EmployeeMessages" component={EmployeeMessages} />
        <Stack.Screen name="EmployeeProfile" component={EmployeeProfile} />
        <Stack.Screen
          name="EmployeeNotifications"
          component={EmployeeNotifications}
        />
        <Stack.Screen name="EmployeeAbout" component={EmployeeAbout} />
        <Stack.Screen name="EmployeeTerms" component={EmployeeTerms} />
        <Stack.Screen name="EmployeeHelp" component={EmployeeHelp} />
        <Stack.Screen name="EmployeePolicy" component={EmployeePrivacyPolicy} />
        <Stack.Screen
          name="EmployeeProfileEdit"
          component={EmployeeProfileEdit}
        />
        {/* ✅ JOB_PERSON profile incomplete → goes here */}
        <Stack.Screen
          name="EmployeeProfileSetup"
          component={EmployeeProfileEdit}
        />
        <Stack.Screen
          name="EmployeeChatScreen"
          component={EmployeeChatScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default StackScreenNavigator;
