/* eslint-disable react/no-unstable-nested-components */
import React, {useState, useEffect} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';

import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import ForgotPasswordScreen from './screens/ForgotPasswordScreen';
import ListMember from './screens/ListMember';
import Profile from './screens/Profile';
import About from './screens/About';
import Log from './screens/Log';
import AddMember from './screens/AddMember';
import EditMember from './screens/EditMember';
import {AuthContext, AuthContextType} from './context';

// --- ประกาศ Navigators ---
const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
const AuthStack = createStackNavigator();
const MemStack = createStackNavigator(); // เพิ่มบรรทัดนี้

// --- Stack สำหรับจัดการข้อมูลสมาชิก (List/Add/Edit) ---
function MemStackScreen() {
  return (
    <MemStack.Navigator initialRouteName="ListMember">
      <MemStack.Screen
        name="ListMember"
        component={ListMember}
        options={{
          headerShown: false,
        }}
      />
      <MemStack.Screen
        name="AddMember"
        component={AddMember}
        options={{
          headerShown: true,
          title: 'Add Member',
        }}
      />
      <MemStack.Screen
        name="EditMember"
        component={EditMember}
        options={{
          headerShown: true,
          title: 'Edit Member',
        }}
      />
    </MemStack.Navigator>
  );
}

// --- Stack สำหรับหน้า Login ---
const AuthStackScreen = () => (
  <AuthStack.Navigator initialRouteName="LoginScreen">
    <AuthStack.Screen
      name="LoginScreen"
      component={LoginScreen}
      options={{title: 'Sign in'}}
    />
    <AuthStack.Screen
      name="SignupScreen"
      component={SignupScreen}
      options={{title: 'Sign up'}}
    />
    <AuthStack.Screen
      name="ForgotPasswordScreen"
      component={ForgotPasswordScreen}
      options={{title: 'Forgot password'}}
    />
  </AuthStack.Navigator>
);

// --- Tab หลักด้านล่าง ---
function HomeTabs() {
  return (
    <Tab.Navigator
      initialRouteName="MemberTab"
      screenOptions={({route}) => ({
        tabBarIcon: ({focused, color, size}) => {
          let iconName: string = 'help';
          if (route.name === 'MemberTab') {
            iconName = 'list';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          } else if (route.name === 'About') {
            iconName = focused ? 'aperture' : 'aperture-outline';
          } else if (route.name === 'Log') {
            iconName = focused ? 'log-in' : 'log-in-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: 'tomato',
        tabBarInactiveTintColor: 'gray',
      })}>
      {/* เปลี่ยนมาใช้ MemStackScreen เพื่อให้กดไปหน้า Add/Edit ได้ */}
      <Tab.Screen
        name="MemberTab"
        component={MemStackScreen}
        options={{title: 'Members'}}
      />
      <Tab.Screen name="Profile" component={Profile} />
      <Tab.Screen name="About" component={About} />
      <Tab.Screen name="Log" component={Log} />
    </Tab.Navigator>
  );
}

// --- Component หลักของแอป ---
const App = () => {
  const [authState, setAuthState] = useState({
    user: '',
    signedIn: false,
  });

  const getLogin = async () => {
    try {
      const value = await AsyncStorage.getItem('Logined');
      if (value != null) {
        setAuthState({
          user: value,
          signedIn: true,
        });
      }
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    getLogin();
  }, []);

  return (
    <AuthContext.Provider value={[authState, setAuthState] as AuthContextType}>
      <NavigationContainer>
        <Stack.Navigator>
          {authState.signedIn === false ? (
            <Stack.Screen
              name="AuthStackScreen"
              component={AuthStackScreen}
              options={{headerShown: false}}
            />
          ) : (
            <Stack.Screen
              name="HomeTabs"
              component={HomeTabs}
              options={{headerShown: false}}
            />
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </AuthContext.Provider>
  );
};

export default App;