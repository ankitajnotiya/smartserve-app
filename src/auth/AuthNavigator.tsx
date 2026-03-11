import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import LoginScreen from './LoginScreen';
import SignupScreen from './SignupScreen';

interface AuthNavigatorProps {
  onAuthSuccess?: () => void;
  initialScreen?: 'login' | 'signup';
}

const AuthNavigator: React.FC<AuthNavigatorProps> = ({ onAuthSuccess, initialScreen = 'login' }) => {
  const [currentScreen, setCurrentScreen] = useState<'login' | 'signup'>(initialScreen);

  const handleLogin = async (email: string, password: string) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Allow any login for demo
    console.log('Login successful for:', email);
    onAuthSuccess?.();
  };

  const handleSignup = async (userData: {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
  }) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock signup logic
    if (userData.email === 'test@example.com') {
      throw new Error('Email already exists');
    } else {
      console.log('Signup successful', userData);
      // After successful signup, redirect to home page
      onAuthSuccess?.();
    }
  };

  return (
    <View style={styles.container}>
      {currentScreen === 'login' ? (
        <LoginScreen
          onLogin={handleLogin}
          onNavigateToSignup={() => setCurrentScreen('signup')}
        />
      ) : (
        <SignupScreen
          onSignup={handleSignup}
          onNavigateToLogin={() => setCurrentScreen('login')}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default AuthNavigator;
