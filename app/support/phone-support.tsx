import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Linking } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

interface SupportNumber {
  id: string;
  country: string;
  number: string;
  availability: string;
  type: string;
}

export default function PhoneSupportScreen() {
  const supportNumbers: SupportNumber[] = [
    {
      id: '1',
      country: 'United States',
      number: '+1-800-123-4567',
      availability: '24/7',
      type: 'Toll-Free',
    },
    {
      id: '2',
      country: 'United Kingdom',
      number: '+44-20-1234-5678',
      availability: '9 AM - 6 PM GMT',
      type: 'Local',
    },
    {
      id: '3',
      country: 'India',
      number: '+91-98765-43210',
      availability: '24/7',
      type: 'Toll-Free',
    },
    {
      id: '4',
      country: 'Australia',
      number: '+61-2-1234-5678',
      availability: '8 AM - 8 PM AEST',
      type: 'Local',
    },
  ];

  const makeCall = (number: string) => {
    Linking.openURL(`tel:${number}`);
  };

  return (
    <ThemedView style={[styles.container, { marginTop: 25 }]}>
      <View style={styles.header}>
        <ThemedText type="title" style={styles.headerTitle}>Phone Support</ThemedText>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.infoCard}>
          <IconSymbol name="info.circle" size={20} color="#007AFF" />
          <ThemedText style={styles.infoText}>
            Get immediate assistance from our support team via phone. We're here to help you with any questions or issues.
          </ThemedText>
        </View>

        <ThemedText type="subtitle" style={styles.sectionTitle}>Support Numbers</ThemedText>
        
        {supportNumbers.map((support) => (
          <View key={support.id} style={styles.numberCard}>
            <View style={styles.numberHeader}>
              <ThemedText type="defaultSemiBold">{support.country}</ThemedText>
              <View style={[styles.availabilityBadge, { backgroundColor: support.availability === '24/7' ? '#34C759' : '#FF9500' }]}>
                <ThemedText style={styles.availabilityText}>{support.availability}</ThemedText>
              </View>
            </View>
            
            <View style={styles.numberInfo}>
              <ThemedText style={styles.phoneNumber}>{support.number}</ThemedText>
              <ThemedText style={styles.numberType}>{support.type}</ThemedText>
            </View>
            
            <TouchableOpacity 
              style={styles.callButton}
              onPress={() => makeCall(support.number)}
            >
              <IconSymbol name="phone.fill" size={16} color="white" />
              <ThemedText style={styles.callButtonText}>Call Now</ThemedText>
            </TouchableOpacity>
          </View>
        ))}

        <View style={styles.emergencySection}>
          <ThemedText type="subtitle" style={styles.emergencyTitle}>Emergency Support</ThemedText>
          <View style={styles.emergencyCard}>
            <IconSymbol name="exclamationmark.triangle" size={24} color="#FF3B30" />
            <View style={styles.emergencyInfo}>
              <ThemedText style={styles.emergencyNumber}>+1-800-EMERGENCY</ThemedText>
              <ThemedText style={styles.emergencyText}>For urgent issues only</ThemedText>
              <ThemedText style={styles.emergencyAvailability}>Available 24/7</ThemedText>
            </View>
            <TouchableOpacity 
              style={[styles.callButton, styles.emergencyCallButton]}
              onPress={() => makeCall('+1-800-36374263')}
            >
              <IconSymbol name="phone.fill" size={16} color="white" />
              <ThemedText style={styles.callButtonText}>Emergency Call</ThemedText>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.tipsSection}>
          <ThemedText type="subtitle" style={styles.tipsTitle}>Calling Tips</ThemedText>
          <View style={styles.tipItem}>
            <IconSymbol name="checkmark.circle" size={16} color="#34C759" />
            <ThemedText style={styles.tipText}>Have your account information ready</ThemedText>
          </View>
          <View style={styles.tipItem}>
            <IconSymbol name="checkmark.circle" size={16} color="#34C759" />
            <ThemedText style={styles.tipText}>Be prepared to describe your issue in detail</ThemedText>
          </View>
          <View style={styles.tipItem}>
            <IconSymbol name="checkmark.circle" size={16} color="#34C759" />
            <ThemedText style={styles.tipText}>Call during off-peak hours for faster service</ThemedText>
          </View>
        </View>

        {/* Additional Support Options */}
        <View style={styles.supportLinksSection}>
          <ThemedText type="subtitle" style={styles.supportLinksTitle}>Other Support Options:</ThemedText>
          <View style={styles.supportLinksContainer}>
            <TouchableOpacity style={styles.supportLink}>
              <ThemedText style={styles.supportLinkText}>💬 Live Chat Support</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity style={styles.supportLink}>
              <ThemedText style={styles.supportLinkText}>📧 Email Tracking</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity style={styles.supportLink}>
              <ThemedText style={styles.supportLinkText}>📚 Knowledge Base</ThemedText>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    marginLeft: 10,
    fontFamily: Fonts.rounded,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: '#E3F2FD',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: 'center',
  },
  infoText: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
  },
  sectionTitle: {
    marginBottom: 16,
    fontFamily: Fonts.rounded,
  },
  numberCard: {
    backgroundColor: '#F8F8F8',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  numberHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  availabilityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  availabilityText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  numberInfo: {
    marginBottom: 12,
  },
  phoneNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  numberType: {
    fontSize: 12,
    opacity: 0.7,
  },
  callButton: {
    flexDirection: 'row',
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  callButtonText: {
    color: 'white',
    marginLeft: 8,
    fontWeight: 'bold',
  },
  emergencySection: {
    marginTop: 24,
  },
  emergencyTitle: {
    marginBottom: 16,
    fontFamily: Fonts.rounded,
  },
  emergencyCard: {
    flexDirection: 'row',
    backgroundColor: '#FFEBEE',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  emergencyInfo: {
    flex: 1,
    marginLeft: 12,
  },
  emergencyNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF3B30',
    marginBottom: 4,
  },
  emergencyText: {
    fontSize: 12,
    marginBottom: 4,
  },
  emergencyAvailability: {
    fontSize: 12,
    opacity: 0.7,
  },
  emergencyCallButton: {
    backgroundColor: '#FF3B30',
  },
  tipsSection: {
    marginTop: 24,
    marginBottom: 20,
  },
  tipsTitle: {
    marginBottom: 16,
    fontFamily: Fonts.rounded,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  tipText: {
    marginLeft: 8,
    fontSize: 14,
  },
  supportLinksSection: {
    marginTop: 24,
    marginBottom: 20,
  },
  supportLinksTitle: {
    marginBottom: 16,
    fontFamily: Fonts.rounded,
  },
  supportLinksContainer: {
    flexDirection: 'column',
    gap: 12,
  },
  supportLink: {
    backgroundColor: '#F8F8F8',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    flexDirection: 'row',
    alignItems: 'center',
  },
  supportLinkText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
    flex: 1,
  },
});
