import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Share } from 'react-native';
import { useState } from 'react';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

interface ReceiptItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
  category: string;
}

interface Receipt {
  id: string;
  merchant: string;
  date: Date;
  items: ReceiptItem[];
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod: string;
  status: 'completed' | 'pending' | 'refunded';
  transactionId: string;
}

export default function DigitalReceiptScreen() {
  const [receipts] = useState<Receipt[]>([
    {
      id: 'RCP-001',
      merchant: 'Tech Store Online',
      date: new Date('2024-01-15T10:30:00'),
      items: [
        { id: '1', name: 'Wireless Headphones', quantity: 1, price: 89.99, category: 'Electronics' },
        { id: '2', name: 'Phone Case', quantity: 2, price: 15.99, category: 'Accessories' },
        { id: '3', name: 'Screen Protector', quantity: 1, price: 9.99, category: 'Accessories' },
      ],
      subtotal: 131.96,
      tax: 10.56,
      total: 142.52,
      paymentMethod: 'Credit Card ending in 1234',
      status: 'completed',
      transactionId: 'TXN-001',
    },
    {
      id: 'RCP-002',
      merchant: 'Coffee Shop',
      date: new Date('2024-01-14T08:15:00'),
      items: [
        { id: '1', name: 'Latte', quantity: 2, price: 4.50, category: 'Beverage' },
        { id: '2', name: 'Croissant', quantity: 1, price: 3.25, category: 'Food' },
      ],
      subtotal: 12.25,
      tax: 0.98,
      total: 13.23,
      paymentMethod: 'Digital Wallet',
      status: 'completed',
      transactionId: 'TXN-002',
    },
  ]);

  const shareReceipt = async (receipt: Receipt) => {
    const receiptText = `
Receipt #${receipt.id}
Merchant: ${receipt.merchant}
Date: ${receipt.date.toLocaleDateString()}
Transaction ID: ${receipt.transactionId}

Items:
${receipt.items.map(item => `${item.quantity}x ${item.name} - $${item.price.toFixed(2)}`).join('\n')}

Subtotal: $${receipt.subtotal.toFixed(2)}
Tax: $${receipt.tax.toFixed(2)}
Total: $${receipt.total.toFixed(2)}

Payment Method: ${receipt.paymentMethod}
Status: ${receipt.status}
    `.trim();

    try {
      await Share.share({
        message: receiptText,
        title: `Receipt ${receipt.id}`,
      });
    } catch (error) {
      console.error('Error sharing receipt:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return '#34C759';
      case 'pending': return '#FF9500';
      case 'refunded': return '#FF3B30';
      default: return '#8E8E93';
    }
  };

  return (
    <ThemedView style={[styles.container, { marginTop: 25 }]}>
      <View style={styles.header}>
        <IconSymbol name="doc.text" size={24} color="#007AFF" />
        <ThemedText type="title" style={styles.headerTitle}>Digital Receipts</ThemedText>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <ThemedText style={styles.statNumber}>{receipts.length}</ThemedText>
            <ThemedText style={styles.statLabel}>Total Receipts</ThemedText>
          </View>
          <View style={styles.statCard}>
            <ThemedText style={styles.statNumber}>
              ${receipts.reduce((sum, r) => sum + r.total, 0).toFixed(2)}
            </ThemedText>
            <ThemedText style={styles.statLabel}>Total Spent</ThemedText>
          </View>
          <View style={styles.statCard}>
            <ThemedText style={styles.statNumber}>
              {receipts.filter(r => r.status === 'completed').length}
            </ThemedText>
            <ThemedText style={styles.statLabel}>Completed</ThemedText>
          </View>
        </View>

        <View style={styles.featuresSection}>
          <ThemedText type="subtitle" style={styles.featuresTitle}>Receipt Features</ThemedText>
          <View style={styles.featureCard}>
            <IconSymbol name="cloud" size={20} color="#007AFF" />
            <View style={styles.featureInfo}>
              <ThemedText style={styles.featureTitle}>Cloud Storage</ThemedText>
              <ThemedText style={styles.featureDescription}>
                All receipts stored securely in the cloud
              </ThemedText>
            </View>
          </View>
          <View style={styles.featureCard}>
            <IconSymbol name="square.and.arrow.up" size={20} color="#34C759" />
            <View style={styles.featureInfo}>
              <ThemedText style={styles.featureTitle}>Easy Sharing</ThemedText>
              <ThemedText style={styles.featureDescription}>
                Share receipts via email, messaging, or social media
              </ThemedText>
            </View>
          </View>
          <View style={styles.featureCard}>
            <IconSymbol name="magnifyingglass" size={20} color="#FF9500" />
            <View style={styles.featureInfo}>
              <ThemedText style={styles.featureTitle}>Search & Filter</ThemedText>
              <ThemedText style={styles.featureDescription}>
                Find receipts quickly with advanced search
              </ThemedText>
            </View>
          </View>
        </View>

        <ThemedText type="subtitle" style={styles.sectionTitle}>Recent Receipts</ThemedText>
        
        {receipts.map((receipt) => (
          <View key={receipt.id} style={styles.receiptCard}>
            <View style={styles.receiptHeader}>
              <View style={styles.receiptInfo}>
                <ThemedText type="defaultSemiBold">{receipt.merchant}</ThemedText>
                <ThemedText style={styles.receiptDate}>
                  {receipt.date.toLocaleDateString()} at {receipt.date.toLocaleTimeString()}
                </ThemedText>
                <ThemedText style={styles.receiptId}>Receipt #{receipt.id}</ThemedText>
              </View>
              <View style={styles.receiptStatus}>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(receipt.status) }]}>
                  <ThemedText style={styles.statusText}>{receipt.status.toUpperCase()}</ThemedText>
                </View>
                <ThemedText style={styles.receiptTotal}>${receipt.total.toFixed(2)}</ThemedText>
              </View>
            </View>
            
            <View style={styles.itemsSection}>
              <ThemedText style={styles.itemsTitle}>Items ({receipt.items.length})</ThemedText>
              {receipt.items.slice(0, 2).map((item) => (
                <View key={item.id} style={styles.itemRow}>
                  <View style={styles.itemInfo}>
                    <ThemedText style={styles.itemName}>{item.name}</ThemedText>
                    <ThemedText style={styles.itemCategory}>{item.category}</ThemedText>
                  </View>
                  <ThemedText style={styles.itemPrice}>
                    {item.quantity}x ${item.price.toFixed(2)}
                  </ThemedText>
                </View>
              ))}
              {receipt.items.length > 2 && (
                <ThemedText style={styles.moreItems}>
                  +{receipt.items.length - 2} more items
                </ThemedText>
              )}
            </View>
            
            <View style={styles.paymentSection}>
              <View style={styles.paymentRow}>
                <ThemedText style={styles.paymentLabel}>Subtotal</ThemedText>
                <ThemedText style={styles.paymentValue}>${receipt.subtotal.toFixed(2)}</ThemedText>
              </View>
              <View style={styles.paymentRow}>
                <ThemedText style={styles.paymentLabel}>Tax</ThemedText>
                <ThemedText style={styles.paymentValue}>${receipt.tax.toFixed(2)}</ThemedText>
              </View>
              <View style={[styles.paymentRow, styles.totalRow]}>
                <ThemedText style={styles.totalLabel}>Total</ThemedText>
                <ThemedText style={styles.totalValue}>${receipt.total.toFixed(2)}</ThemedText>
              </View>
            </View>
            
            <View style={styles.receiptFooter}>
              <ThemedText style={styles.paymentMethod}>{receipt.paymentMethod}</ThemedText>
              <TouchableOpacity 
                style={styles.shareButton}
                onPress={() => shareReceipt(receipt)}
              >
                <IconSymbol name="square.and.arrow.up" size={16} color="#007AFF" />
                <ThemedText style={styles.shareButtonText}>Share</ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        <View style={styles.benefitsSection}>
          <ThemedText type="subtitle" style={styles.benefitsTitle}>Benefits</ThemedText>
          <View style={styles.benefitItem}>
            <IconSymbol name="checkmark.circle" size={16} color="#34C759" />
            <ThemedText style={styles.benefitText}>Never lose a receipt again</ThemedText>
          </View>
          <View style={styles.benefitItem}>
            <IconSymbol name="checkmark.circle" size={16} color="#34C759" />
            <ThemedText style={styles.benefitText}>Easy expense tracking and budgeting</ThemedText>
          </View>
          <View style={styles.benefitItem}>
            <IconSymbol name="checkmark.circle" size={16} color="#34C759" />
            <ThemedText style={styles.benefitText}>Quick returns and warranty claims</ThemedText>
          </View>
          <View style={styles.benefitItem}>
            <IconSymbol name="checkmark.circle" size={16} color="#34C759" />
            <ThemedText style={styles.benefitText}>Tax deduction documentation</ThemedText>
          </View>
        </View>

        <TouchableOpacity style={styles.exportButton}>
          <IconSymbol name="square.and.arrow.down" size={20} color="white" />
          <ThemedText style={styles.exportButtonText}>Export All Receipts</ThemedText>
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
  receiptCard: {
    backgroundColor: '#F8F8F8',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  receiptHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  receiptInfo: {
    flex: 1,
  },
  receiptDate: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 2,
  },
  receiptId: {
    fontSize: 11,
    opacity: 0.7,
    marginTop: 2,
  },
  receiptStatus: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    marginBottom: 4,
  },
  statusText: {
    color: 'white',
    fontSize: 8,
    fontWeight: 'bold',
  },
  receiptTotal: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  itemsSection: {
    marginBottom: 12,
  },
  itemsTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
    opacity: 0.8,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 14,
  },
  itemCategory: {
    fontSize: 11,
    opacity: 0.7,
  },
  itemPrice: {
    fontSize: 14,
  },
  moreItems: {
    fontSize: 12,
    opacity: 0.7,
    fontStyle: 'italic',
  },
  paymentSection: {
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
    paddingTop: 12,
    marginBottom: 12,
  },
  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  paymentLabel: {
    fontSize: 12,
    opacity: 0.8,
  },
  paymentValue: {
    fontSize: 12,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
    paddingTop: 8,
    marginTop: 8,
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  totalValue: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  receiptFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  paymentMethod: {
    fontSize: 11,
    opacity: 0.7,
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    backgroundColor: '#E3F2FD',
  },
  shareButtonText: {
    color: '#007AFF',
    marginLeft: 4,
    fontSize: 12,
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
  exportButton: {
    flexDirection: 'row',
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  exportButtonText: {
    color: 'white',
    marginLeft: 8,
    fontWeight: 'bold',
    fontSize: 16,
  },
});
