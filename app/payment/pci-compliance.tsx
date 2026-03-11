import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

interface ComplianceItem {
  id: string;
  title: string;
  description: string;
  status: 'compliant' | 'pending' | 'review';
  lastChecked: Date;
  category: string;
}

export default function PCIComplianceScreen() {
  const complianceItems: ComplianceItem[] = [
    {
      id: '1',
      title: 'Data Encryption',
      description: 'All sensitive cardholder data is encrypted using AES-256 encryption standards',
      status: 'compliant',
      lastChecked: new Date('2024-01-15'),
      category: 'Security',
    },
    {
      id: '2',
      title: 'Network Security',
      description: 'Firewall configurations and network segmentation properly implemented',
      status: 'compliant',
      lastChecked: new Date('2024-01-14'),
      category: 'Infrastructure',
    },
    {
      id: '3',
      title: 'Access Control',
      description: 'Role-based access control and authentication mechanisms are in place',
      status: 'compliant',
      lastChecked: new Date('2024-01-13'),
      category: 'Security',
    },
    {
      id: '4',
      title: 'Vulnerability Testing',
      description: 'Regular penetration testing and vulnerability scanning conducted',
      status: 'pending',
      lastChecked: new Date('2024-01-10'),
      category: 'Testing',
    },
    {
      id: '5',
      title: 'Monitoring Systems',
      description: 'Continuous monitoring and logging of all access to network resources',
      status: 'compliant',
      lastChecked: new Date('2024-01-12'),
      category: 'Monitoring',
    },
    {
      id: '6',
      title: 'Security Policy',
      description: 'Comprehensive information security policy maintained and enforced',
      status: 'review',
      lastChecked: new Date('2024-01-08'),
      category: 'Policy',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'compliant': return '#34C759';
      case 'pending': return '#FF9500';
      case 'review': return '#007AFF';
      default: return '#8E8E93';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'compliant': return 'checkmark.circle';
      case 'pending': return 'clock';
      case 'review': return 'eye';
      default: return 'questionmark.circle';
    }
  };

  return (
    <ThemedView style={[styles.container, { marginTop: 25 }]}>
      <View style={styles.header}>
        <IconSymbol name="lock" size={24} color="#007AFF" />
        <ThemedText type="title" style={styles.headerTitle}>PCI Compliance</ThemedText>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.complianceCard}>
          <View style={styles.complianceHeader}>
            <IconSymbol name="shield" size={32} color="#34C759" />
            <View style={styles.complianceInfo}>
              <ThemedText type="subtitle" style={styles.complianceTitle}>
                PCI DSS Compliant
              </ThemedText>
              <ThemedText style={styles.complianceSubtitle}>
                Payment Card Industry Data Security Standard
              </ThemedText>
            </View>
          </View>
          <ThemedText style={styles.complianceDescription}>
            We maintain strict compliance with PCI DSS standards to ensure the security of all payment transactions and protect cardholder data.
          </ThemedText>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <ThemedText style={[styles.statNumber, { color: '#34C759' }]}>
              {complianceItems.filter(item => item.status === 'compliant').length}
            </ThemedText>
            <ThemedText style={styles.statLabel}>Compliant</ThemedText>
          </View>
          <View style={styles.statCard}>
            <ThemedText style={[styles.statNumber, { color: '#FF9500' }]}>
              {complianceItems.filter(item => item.status === 'pending').length}
            </ThemedText>
            <ThemedText style={styles.statLabel}>Pending</ThemedText>
          </View>
          <View style={styles.statCard}>
            <ThemedText style={[styles.statNumber, { color: '#007AFF' }]}>
              {complianceItems.filter(item => item.status === 'review').length}
            </ThemedText>
            <ThemedText style={styles.statLabel}>In Review</ThemedText>
          </View>
        </View>

        <ThemedText type="subtitle" style={styles.sectionTitle}>Compliance Areas</ThemedText>
        
        {complianceItems.map((item) => (
          <View key={item.id} style={styles.complianceItem}>
            <View style={styles.itemHeader}>
              <View style={styles.itemInfo}>
                <ThemedText type="defaultSemiBold">{item.title}</ThemedText>
                <ThemedText style={styles.itemCategory}>{item.category}</ThemedText>
              </View>
              <View style={styles.statusContainer}>
                <IconSymbol 
                  name={getStatusIcon(item.status)} 
                  size={20} 
                  color={getStatusColor(item.status)} 
                />
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
                  <ThemedText style={styles.statusText}>{item.status.toUpperCase()}</ThemedText>
                </View>
              </View>
            </View>
            
            <ThemedText style={styles.itemDescription}>
              {item.description}
            </ThemedText>
            
            <View style={styles.itemFooter}>
              <ThemedText style={styles.lastChecked}>
                Last checked: {item.lastChecked.toLocaleDateString()}
              </ThemedText>
              <TouchableOpacity style={styles.viewButton}>
                <ThemedText style={styles.viewButtonText}>View Details</ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        <View style={styles.certificationSection}>
          <ThemedText type="subtitle" style={styles.certificationTitle}>Certifications</ThemedText>
          <View style={styles.certificationCard}>
            <IconSymbol name="checkmark.seal" size={24} color="#34C759" />
            <View style={styles.certificationInfo}>
              <ThemedText style={styles.certificationName}>PCI DSS Level 1</ThemedText>
              <ThemedText style={styles.certificationDescription}>
                Highest level of certification for service providers
              </ThemedText>
              <ThemedText style={styles.certificationDate}>
                Valid until: December 31, 2024
              </ThemedText>
            </View>
          </View>
        </View>

        <View style={styles.securitySection}>
          <ThemedText type="subtitle" style={styles.securityTitle}>Security Measures</ThemedText>
          <View style={styles.securityItem}>
            <IconSymbol name="checkmark.circle" size={16} color="#34C759" />
            <ThemedText style={styles.securityText}>End-to-end encryption for all transactions</ThemedText>
          </View>
          <View style={styles.securityItem}>
            <IconSymbol name="checkmark.circle" size={16} color="#34C759" />
            <ThemedText style={styles.securityText}>Tokenization of sensitive data</ThemedText>
          </View>
          <View style={styles.securityItem}>
            <IconSymbol name="checkmark.circle" size={16} color="#34C759" />
            <ThemedText style={styles.securityText}>Regular security audits and assessments</ThemedText>
          </View>
          <View style={styles.securityItem}>
            <IconSymbol name="checkmark.circle" size={16} color="#34C759" />
            <ThemedText style={styles.securityText}>24/7 security monitoring</ThemedText>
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
  complianceCard: {
    backgroundColor: '#E8F5E8',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  complianceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  complianceInfo: {
    marginLeft: 12,
    flex: 1,
  },
  complianceTitle: {
    color: '#34C759',
  },
  complianceSubtitle: {
    fontSize: 12,
    opacity: 0.8,
  },
  complianceDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#F8F8F8',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.7,
  },
  sectionTitle: {
    marginBottom: 16,
    fontFamily: Fonts.rounded,
  },
  complianceItem: {
    backgroundColor: '#F8F8F8',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  itemInfo: {
    flex: 1,
  },
  itemCategory: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 2,
  },
  statusContainer: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginTop: 4,
  },
  statusText: {
    color: 'white',
    fontSize: 8,
    fontWeight: 'bold',
  },
  itemDescription: {
    fontSize: 14,
    marginBottom: 12,
    lineHeight: 20,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lastChecked: {
    fontSize: 11,
    opacity: 0.7,
  },
  viewButton: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 4,
    backgroundColor: '#E3F2FD',
  },
  viewButtonText: {
    color: '#007AFF',
    fontSize: 12,
  },
  certificationSection: {
    marginTop: 24,
  },
  certificationTitle: {
    marginBottom: 16,
    fontFamily: Fonts.rounded,
  },
  certificationCard: {
    flexDirection: 'row',
    backgroundColor: '#E8F5E8',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  certificationInfo: {
    marginLeft: 12,
    flex: 1,
  },
  certificationName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  certificationDescription: {
    fontSize: 12,
    opacity: 0.8,
    marginBottom: 4,
  },
  certificationDate: {
    fontSize: 11,
    opacity: 0.7,
  },
  securitySection: {
    marginTop: 24,
    marginBottom: 20,
  },
  securityTitle: {
    marginBottom: 16,
    fontFamily: Fonts.rounded,
  },
  securityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  securityText: {
    marginLeft: 8,
    fontSize: 14,
  },
});
