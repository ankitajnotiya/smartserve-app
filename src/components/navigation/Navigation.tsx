import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

interface NavigationProps {
  logo?: string;
  onProfilePress?: () => void;
  onMenuPress?: () => void;
}

const Navigation: React.FC<NavigationProps> = ({
  logo = 'CareerBridge',
  onProfilePress,
  onMenuPress,
}) => {
  const ProfileIcon = ({ size = 35, color = '#000' }) => (
    <View style={{ width: size, height: size, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: size * 0.6, color }}>👤</Text>
    </View>
  );

  return (
    <View style={styles.navbar}>
      <View style={styles.navLeft}>
        <Text style={styles.logo}>{logo}</Text>
      </View>
      <View style={styles.navRight}>
        <TouchableOpacity style={styles.profileButton} onPress={onProfilePress}>
          <ProfileIcon size={35} color="#947550" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuButton} onPress={onMenuPress}>
          <Text style={styles.menuIcon}>⋮</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    marginTop: 20,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.1)',
  },
  navLeft: {
    flex: 1,
  },
  logo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  navRight: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 8,
  },
  profileButton: {
    padding: 4,
  },
  menuButton: {
    padding: 8,
  },
  menuIcon: {
    fontSize: 20,
    color: '#2c3e50',
  },
});

export default Navigation;
