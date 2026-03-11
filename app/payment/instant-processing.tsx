import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Animated } from 'react-native';
import { useState, useEffect } from 'react';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

interface Transaction {
  id: string;
  amount: number;
  currency: string;
  merchant: string;
  status: 'processing' | 'completed' | 'failed';
  processingTime: number;
  timestamp: Date;
}

export default function InstantProcessingScreen() {
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: 'TXN-001',
      amount: 49.99,
      currency: 'USD',
      merchant: 'Amazon Store',
      status: 'completed',
      processingTime: 0.8,
      timestamp: new Date('2024-01-15T10:30:00'),
    },
    {
      id: 'TXN-002',
      amount: 125.00,
      currency: 'USD',
      merchant: 'Tech Solutions',
      status: 'processing',
      processingTime: 0.0,
      timestamp: new Date('2024-01-15T10:35:00'),
    },
    {
      id: 'TXN-003',
      amount: 29.99,
      currency: 'USD',
      merchant: 'Digital Services',
      status: 'completed',
      processingTime: 1.2,
      timestamp: new Date('2024-01-15T10:40:00'),
    },
  ]);
  const [animatedProgress, setAnimatedProgress] = useState(new Animated.Value(0));

  useEffect(() => {
    const processingTransaction = transactions.find(t => t.status === 'processing');
    if (processingTransaction) {
      // Simulate processing progress
      Animated.timing(animatedProgress, {
        toValue: 1,
        duration: 3000,
        useNativeDriver: false,
      }).start(() => {
        // Update transaction status after animation
        setTransactions(prev => prev.map(t => 
          t.id === processingTransaction.id 
            ? { ...t, status: 'completed', processingTime: 3.0 }
            : t
        ));
        animatedProgress.setValue(0);
      });
    }
  }, [transactions]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return '#34C759';
      case 'processing': return '#FF9500';
      case 'failed': return '#FF3B30';
      default: return '#8E8E93';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return 'checkmark.circle';
      case 'processing': return 'clock';
      case 'failed': return 'xmark.circle';
      default: return 'questionmark.circle';
    }
  };

  return (
    <ThemedView style={[styles.container, { marginTop: 25 }]}>
      <View style={styles.header}>
        <IconSymbol name="bolt" size={24} color="#007AFF" />
        <ThemedText type="title" style={styles.headerTitle}>Instant Processing</ThemedText>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.performanceCard}>
          <View style={styles.performanceHeader}>
            <IconSymbol name="speedometer" size={32} color="#007AFF" />
            <View style={styles.performanceInfo}>
              <ThemedText type="subtitle" style={styles.performanceTitle}>
                Lightning Fast
              </ThemedText>
              <ThemedText style={styles.performanceSubtitle}>
                Average processing time: 1.2 seconds
              </ThemedText>
            </View>
          </View>
          <View style={styles.performanceStats}>
            <View style={styles.performanceStat}>
              <ThemedText style={styles.performanceNumber}>99.9%</ThemedText>
              <ThemedText style={styles.performanceLabel}>Uptime</ThemedText>
            </View>
            <View style={styles.performanceStat}>
              <ThemedText style={styles.performanceNumber}>&lt;2s</ThemedText>
              <ThemedText style={styles.performanceLabel}>Processing</ThemedText>
            </View>
            <View style={styles.performanceStat}>
              <ThemedText style={styles.performanceNumber}>1M+</ThemedText>
              <ThemedText style={styles.performanceLabel}>Transactions</ThemedText>
            </View>
          </View>
        </View>

        <View style={styles.featuresSection}>
          <ThemedText type="subtitle" style={styles.featuresTitle}>Processing Features</ThemedText>
          <View style={styles.featureCard}>
            <IconSymbol name="bolt" size={20} color="#FF9500" />
            <View style={styles.featureInfo}>
              <ThemedText style={styles.featureTitle}>Real-time Processing</ThemedText>
              <ThemedText style={styles.featureDescription}>
                Process transactions in real-time with instant confirmation
              </ThemedText>
            </View>
          </View>
          <View style={styles.featureCard}>
            <IconSymbol name="shield" size={20} color="#34C759" />
            <View style={styles.featureInfo}>
              <ThemedText style={styles.featureTitle}>Secure Processing</ThemedText>
              <ThemedText style={styles.featureDescription}>
                Bank-level security with fraud detection and prevention
              </ThemedText>
            </View>
          </View>
          <View style={styles.featureCard}>
            <IconSymbol name="globe" size={20} color="#007AFF" />
            <View style={styles.featureInfo}>
              <ThemedText style={styles.featureTitle}>Global Network</ThemedText>
              <ThemedText style={styles.featureDescription}>
                Process payments from anywhere in the world instantly
              </ThemedText>
            </View>
          </View>
        </View>

        <ThemedText type="subtitle" style={styles.sectionTitle}>Recent Transactions</ThemedText>
        
        {transactions.map((transaction) => (
          <View key={transaction.id} style={styles.transactionCard}>
            <View style={styles.transactionHeader}>
              <View style={styles.transactionInfo}>
                <ThemedText type="defaultSemiBold">{transaction.id}</ThemedText>
                <ThemedText style={styles.transactionMerchant}>{transaction.merchant}</ThemedText>
              </View>
              <View style={styles.transactionStatus}>
                <IconSymbol 
                  name={getStatusIcon(transaction.status)} 
                  size={20} 
                  color={getStatusColor(transaction.status)} 
                />
                <ThemedText style={[styles.statusText, { color: getStatusColor(transaction.status) }]}>
                  {transaction.status.toUpperCase()}
                </ThemedText>
              </View>
            </View>
            
            <View style={styles.transactionDetails}>
              <ThemedText style={styles.transactionAmount}>
                {transaction.currency} {transaction.amount.toFixed(2)}
              </ThemedText>
              <ThemedText style={styles.transactionTime}>
                {transaction.timestamp.toLocaleTimeString()}
              </ThemedText>
            </View>
            
            {transaction.status === 'processing' && (
              <View style={styles.progressContainer}>
                <ThemedText style={styles.progressText}>Processing...</ThemedText>
                <View style={styles.progressBar}>
                  <Animated.View 
                    style={[
                      styles.progressFill, 
                      { 
                        width: animatedProgress.interpolate({
                          inputRange: [0, 1],
                          outputRange: ['0%', '100%'],
                        })
                      }
                    ]} 
                  />
                </View>
              </View>
            )}
            
            {transaction.status === 'completed' && (
              <View style={styles.completedInfo}>
                <IconSymbol name="checkmark.circle" size={16} color="#34C759" />
                <ThemedText style={styles.completedText}>
                  Completed in {transaction.processingTime}s
                </ThemedText>
              </View>
            )}
          </View>
        ))}

        <View style={styles.benefitsSection}>
          <ThemedText type="subtitle" style={styles.benefitsTitle}>Benefits</ThemedText>
          <View style={styles.benefitItem}>
            <IconSymbol name="checkmark.circle" size={16} color="#34C759" />
            <ThemedText style={styles.benefitText}>No waiting time for customers</ThemedText>
          </View>
          <View style={styles.benefitItem}>
            <IconSymbol name="checkmark.circle" size={16} color="#34C759" />
            <ThemedText style={styles.benefitText}>Improved customer experience</ThemedText>
          </View>
          <View style={styles.benefitItem}>
            <IconSymbol name="checkmark.circle" size={16} color="#34C759" />
            <ThemedText style={styles.benefitText}>Higher conversion rates</ThemedText>
          </View>
          <View style={styles.benefitItem}>
            <IconSymbol name="checkmark.circle" size={16} color="#34C759" />
            <ThemedText style={styles.benefitText}>Reduced cart abandonment</ThemedText>
          </View>
        </View>

        <TouchableOpacity style={styles.testButton}>
          <IconSymbol name="play.circle" size={20} color="white" />
          <ThemedText style={styles.testButtonText}>Test Processing Speed</ThemedText>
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
  performanceCard: {
    backgroundColor: '#E3F2FD',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  performanceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  performanceInfo: {
    marginLeft: 12,
    flex: 1,
  },
  performanceTitle: {
    color: '#007AFF',
  },
  performanceSubtitle: {
    fontSize: 12,
    opacity: 0.8,
  },
  performanceStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  performanceStat: {
    alignItems: 'center',
  },
  performanceNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  performanceLabel: {
    fontSize: 12,
    opacity: 0.7,
  },
  featuresSection: {
    marginBottom: 20,
  },
  featuresTitle: {
    marginBottom: 16,
    fontFamily: Fonts.rounded,
  },
  featureCard: {
    flexDirection: 'row',
    backgroundColor: '#F8F8F8',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 8,
  },
  featureInfo: {
    marginLeft: 12,
    flex: 1,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 12,
    opacity: 0.8,
  },
  sectionTitle: {
    marginBottom: 16,
    fontFamily: Fonts.rounded,
  },
  transactionCard: {
    backgroundColor: '#F8F8F8',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionMerchant: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 2,
  },
  transactionStatus: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
    marginTop: 4,
  },
  transactionDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  transactionTime: {
    fontSize: 12,
    opacity: 0.7,
  },
  progressContainer: {
    marginTop: 8,
  },
  progressText: {
    fontSize: 12,
    marginBottom: 4,
    color: '#FF9500',
  },
  progressBar: {
    height: 4,
    backgroundColor: '#E5E5EA',
    borderRadius: 2,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FF9500',
    borderRadius: 2,
  },
  completedInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  completedText: {
    marginLeft: 8,
    fontSize: 12,
    color: '#34C759',
  },
  benefitsSection: {
    marginTop: 24,
    marginBottom: 20,
  },
  benefitsTitle: {
    marginBottom: 16,
    fontFamily: Fonts.rounded,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  benefitText: {
    marginLeft: 8,
    fontSize: 14,
  },
  testButton: {
    flexDirection: 'row',
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  testButtonText: {
    color: 'white',
    marginLeft: 8,
    fontWeight: 'bold',
    fontSize: 16,
  },
});
