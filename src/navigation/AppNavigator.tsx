import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import PaywallScreen from '../screens/PaywallScreen';
import MeditationsScreen from '../screens/MeditationsScreen';
import PlayerScreen from '../screens/PlayerScreen';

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
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Paywall"
        screenOptions={{
          headerShown: false,
          animation: 'fade',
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
