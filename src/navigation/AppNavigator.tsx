import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import PaywallScreen from '../screens/PaywallScreen';
import MeditationsScreen from '../screens/MeditationsScreen';
import PlayerScreen from '../screens/PlayerScreen';

const DarkNavTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#0f0a1e',
  },
};

export type RootStackParamList = {
  Paywall: undefined;
  Main: undefined;
  Player: {
    meditationId: string;
    filter: string;
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer theme={DarkNavTheme}>
      <Stack.Navigator
        initialRouteName="Paywall"
        screenOptions={{
          headerShown: false,
          animation: 'none',
          contentStyle: { backgroundColor: '#0f0a1e' },
        }}
      >
        <Stack.Screen name="Paywall" component={PaywallScreen} />
        <Stack.Screen name="Main" component={MeditationsScreen} />
        <Stack.Screen
          name="Player"
          component={PlayerScreen}
          options={{ animation: 'slide_from_bottom' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
