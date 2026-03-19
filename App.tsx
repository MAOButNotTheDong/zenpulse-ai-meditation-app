import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { SubscriptionProvider } from './src/context/SubscriptionContext';
import { LanguageProvider } from './src/context/LanguageContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <LanguageProvider>
        <SubscriptionProvider>
          <AppNavigator />
        </SubscriptionProvider>
      </LanguageProvider>
    </SafeAreaProvider>
  );
}
