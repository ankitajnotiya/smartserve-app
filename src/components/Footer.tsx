import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

interface FooterProps {
  onAboutPress?: () => void;
  onPrivacyPress?: () => void;
  onTermsPress?: () => void;
  onContactPress?: () => void;
}

const Footer: React.FC<FooterProps> = ({ 
  onAboutPress, 
  onPrivacyPress, 
  onTermsPress, 
  onContactPress 
}) => {
  return (
    <View style={styles.footerContainer}>
      <View style={styles.socialIconsContainer}>
        <TouchableOpacity style={styles.socialIcon}>
          <Text style={styles.socialIconText}>f</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialIcon}>
          <Text style={styles.socialIconText}>in</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialIcon}>
          <Text style={styles.socialIconText}>𝕏</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialIcon}>
          <Text style={styles.socialIconText}>▶</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.footerNavContainer}>
        <TouchableOpacity>
          <Text style={[styles.footerNavLink, { color: '#947550' }]}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onAboutPress}>
          <Text style={styles.footerNavLink}>About Us</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onPrivacyPress}>
          <Text style={styles.footerNavLink}>Privacy Policy</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onTermsPress}>
          <Text style={styles.footerNavLink}>Terms & Conditions</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onContactPress}>
          <Text style={styles.footerNavLink}>Contact Us</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.copyrightContainer}>
        <Text style={styles.copyrightText}>© 2025 CareerBridge | All rights reserved</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  footerContainer: {
    backgroundColor: '#ffffff',
    paddingVertical: 20,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  socialIconsContainer: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  socialIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#947550',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
    backgroundColor: '#ffffff',
  },
  socialIconText: {
    color: '#947550',
    fontSize: 18,
    fontWeight: 'bold',
  },
  footerNavContainer: {
    flexDirection: 'row',
    marginBottom: 15,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  footerNavLink: {
    color: '#7f8c8d',
    fontSize: 14,
    marginHorizontal: 10,
    marginVertical: 5,
  },
  copyrightContainer: {
    backgroundColor: '#947550',
    width: '100%',
    paddingVertical: 15,
    alignItems: 'center',
  },
  copyrightText: {
    color: '#ffffff',
    fontSize: 14,
  },
});

export default Footer;
