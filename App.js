import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from './pages/HomeScreen';
import ApartScreen from './pages/ApartScreen';
import HouseScreen from './pages/HouseScreen';
import DetailScreen from './pages/DetailScreen';

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const PRIMARY = '#111';
const SECONDARY = '#444';

function RentScreen() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,

        tabBarActiveTintColor: '#000000',
        tabBarInactiveTintColor: '#888',

        tabBarLabelStyle: {
          fontWeight: 'bold',
          fontSize: 13,
        },

        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#111',
        },
      }}
    >
      <Tab.Screen name="Apart" component={ApartScreen} />
      <Tab.Screen name="House" component={HouseScreen} />
    </Tab.Navigator>
  );
}

function DrawerNavigator() {
  return (
    <Drawer.Navigator
      initialRouteName="HOME"
      screenOptions={{
        drawerType: 'permanent',

        headerLeft: () => null,

        headerStyle: {
          backgroundColor: '#fff',
          borderBottomWidth: 1,
          borderBottomColor: '#ddd',
        },

        headerTintColor: '#111',

        headerTitleStyle: {
          fontWeight: 'bold',
        },

        headerTitle: 'In The House Apps',

        drawerActiveTintColor: PRIMARY,
        drawerInactiveTintColor: SECONDARY,

        drawerActiveBackgroundColor: '#0f86db',

        drawerStyle: {
          backgroundColor: '#fff',
          width: 220,
        },

        drawerLabelStyle: {
          fontWeight: 'bold',
          fontSize: 15,
          letterSpacing: 1,
        },
      }}
    >
      <Drawer.Screen name="HOME" component={HomeScreen} />
      <Drawer.Screen name="RENT" component={RentScreen} />
    </Drawer.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Main"
          component={DrawerNavigator}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={{
            title: 'In The House Apps',

            headerStyle: {
              backgroundColor: '#fff',
            },

            headerTintColor: '#111',

            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}