import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

interface SecurityFeature {
  id: string;
  title: string;
  description: string;
  icon: string;
  status: 'active' | 'enabled' | 'monitored';
  level: 'essential' | 'advanced' | 'premium';
}

interface ThreatProtection {
  id: string;
  name: string;
  description: string;
  protectionLevel: number;
  status: 'enabled' | 'disabled' | 'monitoring';
}

export default function PaymentSafetyScreen() {
  const securityFeatures: SecurityFeature[] = [
    {
      id: '1',
      title: 'SSL/TLS Encryption',
      description: 'All payment data is encrypted using industry-standard SSL/TLS protocols',
      icon: 'lock',
      status: 'active',
      level: 'essential',
    },
    {
      id: '2',
      title: 'Fraud Detection',
      description: 'Advanced AI-powered fraud detection system monitors all transactions',
      icon: 'shield',
      status: 'active',
      level: 'essential',
    },
    {
      id: '3',
      title: '3D Secure Authentication',
      description: 'Additional layer of security for online card payments',
      icon: 'checkmark.seal',
      status: 'enabled',
      level: 'advanced',
    },
    {
      id: '4',
      title: 'Tokenization',
      description: 'Sensitive card data is replaced with secure tokens during transactions',
      icon: 'key',
      status: 'active',
      level: 'advanced',
    },
    {
      id: '5',
      title: 'Biometric Authentication',
      description: 'Fingerprint and facial recognition for secure payment approval',
      icon: 'person.crop.circle',
      status: 'enabled',
      level: 'premium',
    },
    {
      id: '6',
      title: 'Real-time Monitoring',
      description: '24/7 monitoring of all payment activities and transactions',
      icon: 'eye',
      status: 'monitored',
      level: 'essential',
    },
  ];

  const threatProtections: ThreatProtection[] = [
    {
      id: '1',
      name: 'Phishing Protection',
      description: 'Detects and blocks phishing attempts targeting payment information',
      protectionLevel: 95,
      status: 'enabled',
    },
    {
      id: '2',
      name: 'Malware Scanner',
      description: 'Scans for malware that could compromise payment security',
      protectionLevel: 92,
      status: 'enabled',
    },
    {
      id: '3',
      name: 'Identity Theft Protection',
      description: 'Monitors and protects against identity theft attempts',
      protectionLevel: 88,
      status: 'monitoring',
    },
    {
      id: '4',
      name: 'Data Breach Monitoring',
      description: 'Continuously monitors for potential data breaches',
      protectionLevel: 90,
      status: 'enabled',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '#34C759';
      case 'enabled': return '#007AFF';
      case 'monitored': return '#FF9500';
      case 'disabled': return '#FF3B30';
      default: return '#8E8E93';
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'essential': return '#34C759';
      case 'advanced': return '#007AFF';
      case 'premium': return '#AF52DE';
      default: return '#8E8E93';
    }
  };

  const getProtectionColor = (level: number) => {
    if (level >= 90) return '#34C759';
    if (level >= 80) return '#FF9500';
    return '#FF3B30';
  };

  return (
    <ThemedView style={[styles.container, { marginTop: 25 }]}>
      <View style={styles.header}>
        <ThemedText type="title" style={styles.headerTitle}>Payment Safety</ThemedText>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.safetyCard}>
          <View style={styles.safetyHeader}>
            <View style={styles.safetyInfo}>
              <ThemedText type="subtitle" style={styles.safetyTitle}>
                Secure Payments Guaranteed
              </ThemedText>
              <ThemedText style={styles.safetySubtitle}>
                Bank-level security for all transactions
              </ThemedText>
            </View>
          </View>
          <View style={styles.safetyStats}>
            <View style={styles.safetyStat}>
              <ThemedText style={styles.safetyNumber}>100%</ThemedText>
              <ThemedText style={styles.safetyLabel}>Encrypted</ThemedText>
            </View>
            <View style={styles.safetyStat}>
              <ThemedText style={styles.safetyNumber}>24/7</ThemedText>
              <ThemedText style={styles.safetyLabel}>Monitoring</ThemedText>
            </View>
            <View style={styles.safetyStat}>
              <ThemedText style={styles.safetyNumber}>0</ThemedText>
              <ThemedText style={styles.safetyLabel}>Breaches</ThemedText>
            </View>
          </View>
        </View>

        <ThemedText type="subtitle" style={styles.sectionTitle}>Security Features</ThemedText>
        
        {securityFeatures.map((feature) => (
          <View key={feature.id} style={styles.featureCard}>
            <View style={styles.featureHeader}>
              <View style={styles.featureInfo}>
                <IconSymbol name={feature.icon} size={20} color={getLevelColor(feature.level)} />
                <View style={styles.featureTitleContainer}>
                  <ThemedText type="defaultSemiBold">{feature.title}</ThemedText>
                  <View style={styles.featureBadges}>
                    <View style={[styles.levelBadge, { backgroundColor: getLevelColor(feature.level) }]}>
                      <ThemedText style={styles.badgeText}>{feature.level.toUpperCase()}</ThemedText>
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: getStatusColor(feature.status) }]}>
                      <ThemedText style={styles.badgeText}>{feature.status.toUpperCase()}</ThemedText>
                    </View>
                  </View>
                </View>
              </View>
            </View>
            
            <ThemedText style={styles.featureDescription}>
              {feature.description}
            </ThemedText>
          </View>
        ))}

        <ThemedText type="subtitle" style={styles.sectionTitle}>Threat Protection</ThemedText>
        
        {threatProtections.map((threat) => (
          <View key={threat.id} style={styles.threatCard}>
            <View style={styles.threatHeader}>
              <View style={styles.threatInfo}>
                <ThemedText type="defaultSemiBold">{threat.name}</ThemedText>
                <ThemedText style={styles.threatDescription}>
                  {threat.description}
                </ThemedText>
              </View>
              <View style={styles.protectionContainer}>
                <View style={styles.protectionCircle}>
                  <ThemedText style={[
                    styles.protectionNumber,
                    { color: getProtectionColor(threat.protectionLevel) }
                  ]}>
                    {threat.protectionLevel}%
                  </ThemedText>
                </View>
                <View style={[styles.threatStatus, { backgroundColor: getStatusColor(threat.status) }]}>
                  <ThemedText style={styles.statusText}>{threat.status.toUpperCase()}</ThemedText>
                </View>
              </View>
            </View>
            
            <View style={styles.progressBar}>
              <View style={[
                styles.progressFill,
                { 
                  width: `${threat.protectionLevel}%`,
                  backgroundColor: getProtectionColor(threat.protectionLevel)
                }
              ]} />
            </View>
          </View>
        ))}

        <View style={styles.certificationsSection}>
          <ThemedText type="subtitle" style={styles.certificationsTitle}>Security Certifications</ThemedText>
          <View style={styles.certificationCard}>
            <IconSymbol name="checkmark.seal" size={24} color="#34C759" />
            <View style={styles.certificationInfo}>
              <ThemedText style={styles.certificationName}>PCI DSS Certified</ThemedText>
              <ThemedText style={styles.certificationDescription}>
                Payment Card Industry Data Security Standard compliance
              </ThemedText>
            </View>
          </View>
          <View style={styles.certificationCard}>
            <IconSymbol name="checkmark.seal" size={24} color="#007AFF" />
            <View style={styles.certificationInfo}>
              <ThemedText style={styles.certificationName}>SOC 2 Type II</ThemedText>
              <ThemedText style={styles.certificationDescription}>
                Service Organization Control 2 Type II certification
              </ThemedText>
            </View>
          </View>
        </View>

        <View style={styles.tipsSection}>
          <ThemedText type="subtitle" style={styles.tipsTitle}>Safety Tips</ThemedText>
          <View style={styles.tipItem}>
            <IconSymbol name="checkmark.circle" size={16} color="#34C759" />
            <ThemedText style={styles.tipText}>Never share your payment details via email or SMS</ThemedText>
          </View>
          <View style={styles.tipItem}>
            <IconSymbol name="checkmark.circle" size={16} color="#34C759" />
            <ThemedText style={styles.tipText}>Always verify the merchant before making payments</ThemedText>
          </View>
          <View style={styles.tipItem}>
            <IconSymbol name="checkmark.circle" size={16} color="#34C759" />
            <ThemedText style={styles.tipText}>Enable two-factor authentication for extra security</ThemedText>
          </View>
          <View style={styles.tipItem}>
            <IconSymbol name="checkmark.circle" size={16} color="#34C759" />
            <ThemedText style={styles.tipText}>Regularly review your transaction history</ThemedText>
          </View>
        </View>

        <TouchableOpacity style={styles.securityCheckButton}>
          <IconSymbol name="shield.checkered" size={20} color="white" />
          <ThemedText style={styles.securityCheckButtonText}>Run Security Check</ThemedText>
        </TouchableOpacity>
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
  safetyCard: {
    backgroundColor: '#E8F5E8',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  safetyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  safetyInfo: {
    marginLeft: 12,
    flex: 1,
  },
  safetyTitle: {
    color: '#34C759',
  },
  safetySubtitle: {
    fontSize: 12,
    opacity: 0.8,
  },
  safetyStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  safetyStat: {
    alignItems: 'center',
  },
  safetyNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  safetyLabel: {
    fontSize: 12,
    opacity: 0.7,
  },
  sectionTitle: {
    marginBottom: 16,
    fontFamily: Fonts.rounded,
  },
  featureCard: {
    backgroundColor: '#F8F8F8',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  featureHeader: {
    marginBottom: 8,
  },
  featureInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  featureTitleContainer: {
    marginLeft: 12,
    flex: 1,
  },
  featureBadges: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 4,
  },
  levelBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  statusBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  badgeText: {
    color: 'white',
    fontSize: 8,
    fontWeight: 'bold',
  },
  featureDescription: {
    fontSize: 14,
    opacity: 0.8,
    lineHeight: 20,
  },
  threatCard: {
    backgroundColor: '#F8F8F8',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  threatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  threatInfo: {
    flex: 1,
  },
  threatDescription: {
    fontSize: 12,
    opacity: 0.8,
    marginTop: 4,
  },
  protectionContainer: {
    alignItems: 'center',
  },
  protectionCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  protectionNumber: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  threatStatus: {
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 6,
  },
  statusText: {
    color: 'white',
    fontSize: 8,
    fontWeight: 'bold',
  },
  progressBar: {
    height: 4,
    backgroundColor: '#E5E5EA',
    borderRadius: 2,
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  certificationsSection: {
    marginTop: 24,
  },
  certificationsTitle: {
    marginBottom: 16,
    fontFamily: Fonts.rounded,
  },
  certificationCard: {
    flexDirection: 'row',
    backgroundColor: '#F8F8F8',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 8,
  },
  certificationInfo: {
    marginLeft: 12,
    flex: 1,
  },
  certificationName: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  certificationDescription: {
    fontSize: 12,
    opacity: 0.8,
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
  securityCheckButton: {
    flexDirection: 'row',
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  securityCheckButtonText: {
    color: 'white',
    marginLeft: 8,
    fontWeight: 'bold',
    fontSize: 16,
  },
});
