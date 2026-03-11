import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AuthNavigator } from '../../src/auth';
import HomeScreen from '../../src/pages/home/HomeScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'home' | 'auth'>('home');

  const handleAuthSuccess = () => {
    // Navigate to main app after successful login/signup
    console.log('Authentication successful! Navigate to main app.');
    setCurrentScreen('home');
  };

  const handleNavigateToAuth = () => {
    setCurrentScreen('auth');
  };

  return (
    <View style={styles.container}>
      {currentScreen === 'home' ? (
        <HomeScreen
          onNavigateToAuth={handleNavigateToAuth}
        />
      ) : (
        <AuthNavigator onAuthSuccess={handleAuthSuccess} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});