import { StyleSheet, View, Text, TouchableOpacity, ScrollView, RefreshControl, Modal, TextInput, Alert } from 'react-native';
import { useState } from 'react';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

interface EmailTicket {
  id: string;
  subject: string;
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  createdAt: Date;
  lastUpdated: Date;
  category: string;
}

interface NewTicket {
  subject: string;
  description: string;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
}

export default function EmailTrackingScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [showNewTicketModal, setShowNewTicketModal] = useState(false);
  const [newTicket, setNewTicket] = useState<NewTicket>({
    subject: '',
    description: '',
    category: 'General',
    priority: 'medium',
  });
  const [tickets, setTickets] = useState<EmailTicket[]>([
    {
      id: 'TKT-001',
      subject: 'Login Issue - Unable to Access Account',
      status: 'in-progress',
      priority: 'high',
      createdAt: new Date('2024-01-15T10:30:00'),
      lastUpdated: new Date('2024-01-15T14:20:00'),
      category: 'Account',
    },
    {
      id: 'TKT-002',
      subject: 'Payment Processing Question',
      status: 'resolved',
      priority: 'medium',
      createdAt: new Date('2024-01-14T09:15:00'),
      lastUpdated: new Date('2024-01-14T16:45:00'),
      category: 'Billing',
    },
    {
      id: 'TKT-003',
      subject: 'Feature Request - Dark Mode Support',
      status: 'open',
      priority: 'low',
      createdAt: new Date('2024-01-13T11:00:00'),
      lastUpdated: new Date('2024-01-13T11:00:00'),
      category: 'Feature',
    },
    {
      id: 'TKT-004',
      subject: 'Bug Report - App Crashes on Startup',
      status: 'in-progress',
      priority: 'urgent',
      createdAt: new Date('2024-01-12T15:30:00'),
      lastUpdated: new Date('2024-01-15T09:00:00'),
      category: 'Technical',
    },
  ]);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return '#007AFF';
      case 'in-progress': return '#FF9500';
      case 'resolved': return '#34C759';
      case 'closed': return '#8E8E93';
      default: return '#8E8E93';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low': return '#34C759';
      case 'medium': return '#FF9500';
      case 'high': return '#FF3B30';
      case 'urgent': return '#AF52DE';
      default: return '#8E8E93';
    }
  };

  const openNewTicketModal = () => {
    setShowNewTicketModal(true);
  };

  const openQuickCreateModal = () => {
    setNewTicket({
      subject: 'Technical Support Request',
      description: 'I am experiencing issues with the application and need assistance. Please help me resolve this problem.',
      category: 'Technical',
      priority: 'medium',
    });
    setShowNewTicketModal(true);
  };

  const closeNewTicketModal = () => {
    setShowNewTicketModal(false);
    setNewTicket({
      subject: '',
      description: '',
      category: 'General',
      priority: 'medium',
    });
  };

  const createNewTicket = () => {
    if (!newTicket.subject.trim() || !newTicket.description.trim()) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    const ticket: EmailTicket = {
      id: `TKT-${Date.now()}`,
      subject: newTicket.subject,
      status: 'open',
      priority: newTicket.priority,
      createdAt: new Date(),
      lastUpdated: new Date(),
      category: newTicket.category,
    };

    setTickets([ticket, ...tickets]);
    closeNewTicketModal();
    Alert.alert('Success', 'Ticket created successfully!');
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <ThemedView style={[styles.container, { marginTop: 25 }]}>
      <View style={styles.header}>
        <IconSymbol name="envelope" size={24} color="#007AFF" />
        <ThemedText type="title" style={styles.headerTitle}>Email Tracking</ThemedText>
        <TouchableOpacity 
          style={styles.createTicketButton}
          onPress={openNewTicketModal}
        >
          <IconSymbol name="plus" size={16} color="white" />
          <ThemedText style={styles.createTicketButtonText}>Create Ticket</ThemedText>
        </TouchableOpacity>
      </View>

      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <ThemedText style={styles.statNumber}>{tickets.length}</ThemedText>
            <ThemedText style={styles.statLabel}>Total Tickets</ThemedText>
          </View>
          <View style={styles.statCard}>
            <ThemedText style={styles.statNumber}>
              {tickets.filter(t => t.status === 'open').length}
            </ThemedText>
            <ThemedText style={styles.statLabel}>Open</ThemedText>
          </View>
          <View style={styles.statCard}>
            <ThemedText style={styles.statNumber}>
              {tickets.filter(t => t.status === 'in-progress').length}
            </ThemedText>
            <ThemedText style={styles.statLabel}>In Progress</ThemedText>
          </View>
          <View style={styles.statCard}>
            <ThemedText style={styles.statNumber}>
              {tickets.filter(t => t.status === 'resolved').length}
            </ThemedText>
            <ThemedText style={styles.statLabel}>Resolved</ThemedText>
          </View>
        </View>

        <ThemedText type="subtitle" style={styles.sectionTitle}>Your Tickets</ThemedText>
        
        {tickets.map((ticket) => (
          <View key={ticket.id} style={styles.ticketCard}>
            <View style={styles.ticketHeader}>
              <View style={styles.ticketInfo}>
                <ThemedText type="defaultSemiBold">{ticket.id}</ThemedText>
                <ThemedText style={styles.ticketCategory}>{ticket.category}</ThemedText>
              </View>
              <View style={styles.ticketBadges}>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(ticket.status) }]}>
                  <ThemedText style={styles.badgeText}>{ticket.status.replace('-', ' ')}</ThemedText>
                </View>
                <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(ticket.priority) }]}>
                  <ThemedText style={styles.badgeText}>{ticket.priority}</ThemedText>
                </View>
              </View>
            </View>
            
            <ThemedText style={styles.ticketSubject} numberOfLines={2}>
              {ticket.subject}
            </ThemedText>
            
            <View style={styles.ticketFooter}>
              <ThemedText style={styles.ticketDate}>
                Created: {formatDate(ticket.createdAt)}
              </ThemedText>
              <ThemedText style={styles.ticketDate}>
                Updated: {formatDate(ticket.lastUpdated)}
              </ThemedText>
            </View>
            
            <TouchableOpacity style={styles.viewButton}>
              <ThemedText style={styles.viewButtonText}>View Details</ThemedText>
              <IconSymbol name="chevron.right" size={16} color="#007AFF" />
            </TouchableOpacity>
          </View>
        ))}

        <View style={styles.helpSection}>
          <ThemedText type="subtitle" style={styles.helpTitle}>Need Help?</ThemedText>
          <View style={styles.helpCard}>
            <IconSymbol name="questionmark.circle" size={20} color="#007AFF" />
            <View style={styles.helpInfo}>
              <ThemedText style={styles.helpTitleText}>Email Support Guidelines</ThemedText>
              <ThemedText style={styles.helpDescription}>
                Learn how to create effective tickets and track their progress
              </ThemedText>
            </View>
            <IconSymbol name="chevron.right" size={16} color="#8E8E93" />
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
              <ThemedText style={styles.supportLinkText}>📞 Phone Support</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity style={styles.supportLink}>
              <ThemedText style={styles.supportLinkText}>📚 Knowledge Base</ThemedText>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Create New Ticket Modal */}
      <Modal
        visible={showNewTicketModal}
        animationType="slide"
        transparent={true}
        onRequestClose={closeNewTicketModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <ThemedText type="title" style={styles.modalTitle}>Create New Ticket</ThemedText>
              <TouchableOpacity style={styles.closeButton} onPress={closeNewTicketModal}>
                <IconSymbol name="xmark" size={20} color="#666" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalContent}>
              <View style={styles.formGroup}>
                <ThemedText style={styles.label}>Subject *</ThemedText>
                <TextInput
                  style={styles.textInput}
                  value={newTicket.subject}
                  onChangeText={(text) => setNewTicket({...newTicket, subject: text})}
                  placeholder="Enter ticket subject"
                  placeholderTextColor="#999"
                />
              </View>

              <View style={styles.formGroup}>
                <ThemedText style={styles.label}>Category</ThemedText>
                <View style={styles.categoryContainer}>
                  {['General', 'Account', 'Billing', 'Technical', 'Feature Request'].map((category) => (
                    <TouchableOpacity
                      key={category}
                      style={[
                        styles.categoryButton,
                        newTicket.category === category && styles.categoryButtonActive
                      ]}
                      onPress={() => setNewTicket({...newTicket, category})}
                    >
                      <ThemedText style={[
                        styles.categoryButtonText,
                        newTicket.category === category && styles.categoryButtonTextActive
                      ]}>
                        {category}
                      </ThemedText>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.formGroup}>
                <ThemedText style={styles.label}>Priority</ThemedText>
                <View style={styles.priorityContainer}>
                  {[
                    { key: 'low', label: 'Low', color: '#34C759' },
                    { key: 'medium', label: 'Medium', color: '#FF9500' },
                    { key: 'high', label: 'High', color: '#FF3B30' },
                    { key: 'urgent', label: 'Urgent', color: '#AF52DE' }
                  ].map((priority) => (
                    <TouchableOpacity
                      key={priority.key}
                      style={[
                        styles.priorityButton,
                        newTicket.priority === priority.key && styles.priorityButtonActive
                      ]}
                      onPress={() => setNewTicket({...newTicket, priority: priority.key as any})}
                    >
                      <View style={[
                        styles.priorityDot,
                        { backgroundColor: priority.color }
                      ]} />
                      <ThemedText style={[
                        styles.priorityButtonText,
                        newTicket.priority === priority.key && styles.priorityButtonTextActive
                      ]}>
                        {priority.label}
                      </ThemedText>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View style={styles.formGroup}>
                <ThemedText style={styles.label}>Description *</ThemedText>
                <TextInput
                  style={[styles.textInput, styles.textArea]}
                  value={newTicket.description}
                  onChangeText={(text) => setNewTicket({...newTicket, description: text})}
                  placeholder="Describe your issue in detail..."
                  placeholderTextColor="#999"
                  multiline
                  numberOfLines={4}
                />
              </View>
            </ScrollView>

            <View style={styles.modalActions}>
              <TouchableOpacity 
                style={[styles.actionButton, styles.cancelButton]} 
                onPress={closeNewTicketModal}
              >
                <ThemedText style={styles.cancelButtonText}>Cancel</ThemedText>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.actionButton, styles.createButton]} 
                onPress={createNewTicket}
              >
                <ThemedText style={styles.createButtonText}>Create Ticket</ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  createTicketButton: {
    flexDirection: 'row',
    backgroundColor: '#007AFF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  createTicketButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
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
  sectionTitle: {
    marginBottom: 16,
    fontFamily: Fonts.rounded,
  },
  ticketCard: {
    backgroundColor: '#F8F8F8',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  ticketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  ticketInfo: {
    flex: 1,
  },
  ticketCategory: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 2,
  },
  ticketBadges: {
    flexDirection: 'column',
    gap: 4,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  ticketSubject: {
    fontSize: 14,
    marginBottom: 12,
    lineHeight: 20,
  },
  ticketFooter: {
    marginBottom: 12,
  },
  ticketDate: {
    fontSize: 11,
    opacity: 0.7,
    marginBottom: 2,
  },
  viewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
  viewButtonText: {
    color: '#007AFF',
    marginRight: 8,
    fontSize: 14,
  },
  helpSection: {
    marginTop: 24,
    marginBottom: 20,
  },
  helpTitle: {
    marginBottom: 16,
    fontFamily: Fonts.rounded,
  },
  helpCard: {
    flexDirection: 'row',
    backgroundColor: '#E3F2FD',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  helpInfo: {
    flex: 1,
    marginLeft: 12,
  },
  helpTitleText: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  helpDescription: {
    fontSize: 12,
    opacity: 0.8,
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
  // Create Ticket Button
  createTicketButton: {
    flexDirection: 'row',
    backgroundColor: '#007AFF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  createTicketButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: 'white',
    borderRadius: 16,
    width: '90%',
    maxWidth: 400,
    maxHeight: '80%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    padding: 4,
  },
  modalContent: {
    padding: 20,
    maxHeight: 400,
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#333',
    backgroundColor: '#F8F8F8',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryButton: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#F8F8F8',
  },
  categoryButtonActive: {
    borderColor: '#007AFF',
    backgroundColor: '#007AFF',
  },
  categoryButtonText: {
    fontSize: 12,
    color: '#666',
  },
  categoryButtonTextActive: {
    color: 'white',
  },
  priorityContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  priorityButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#F8F8F8',
    gap: 6,
  },
  priorityButtonActive: {
    borderColor: '#007AFF',
    backgroundColor: '#007AFF',
  },
  priorityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  priorityButtonText: {
    fontSize: 12,
    color: '#666',
  },
  priorityButtonTextActive: {
    color: 'white',
  },
  modalActions: {
    flexDirection: 'row',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#F8F8F8',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  cancelButtonText: {
    color: '#666',
    fontSize: 14,
    fontWeight: '600',
  },
  createButton: {
    backgroundColor: '#007AFF',
  },
  createButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
});
