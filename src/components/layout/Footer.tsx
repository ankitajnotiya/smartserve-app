import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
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
  onContactPress,
}) => {
  return (
    <View style={styles.footer}>
      <View style={styles.footerContent}>
        <View style={styles.footerSection}>
          <Text style={styles.footerTitle}>About Us</Text>
          <Text style={styles.footerText}>
            Your trusted platform for quality services and solutions
          </Text>
        </View>

        <View style={styles.footerSection}>
          <Text style={styles.footerTitle}>Quick Links</Text>
          <TouchableOpacity style={styles.footerLink} onPress={onAboutPress}>
            <Text style={styles.linkText}>About</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.footerLink} onPress={onPrivacyPress}>
            <Text style={styles.linkText}>Privacy Policy</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.footerLink} onPress={onTermsPress}>
            <Text style={styles.linkText}>Terms of Service</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.footerLink} onPress={onContactPress}>
            <Text style={styles.linkText}>Contact Us</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.footerBottom}>
        <Text style={styles.copyright}>
          2026 CareerBridge. All rights reserved.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  footer: {
    backgroundColor: '#2c3e50',
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  footerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  footerSection: {
    flex: 1,
    alignItems: 'flex-start',
  },
  footerTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 15,
  },
  footerText: {
    fontSize: 14,
    color: '#bdc3c7',
    marginBottom: 5,
    lineHeight: 20,
  },
  footerLink: {
    marginBottom: 8,
  },
  linkText: {
    fontSize: 14,
    color: '#3498db',
  },
  footerBottom: {
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#34495e',
    paddingTop: 20,
  },
  copyright: {
    fontSize: 12,
    color: '#95a5a6',
    textAlign: 'center',
  },
});

export default Footer;
