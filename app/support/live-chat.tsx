import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Alert, TextInput } from 'react-native';
import { useState } from 'react';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'support';
  timestamp: Date;
}

const supportResponses = [
  'Thank you for your message. Let me help you with that.',
  'I understand your concern. Let me look into this for you.',
  'That\'s a great question! Let me assist you with that.',
  'I\'m here to help. Could you provide more details about this issue?',
  'Thanks for reaching out. Our team is ready to assist you.',
];

const quickResponses = [
  'I need help with my account',
  'I have a payment issue',
  'I want to report a bug',
  'I need technical support',
];

export default function LiveChatScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! Welcome to our live chat support. How can I help you today?',
      sender: 'support',
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = () => {
    if (inputText.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        text: inputText,
        sender: 'user',
        timestamp: new Date(),
      };
      setMessages([...messages, newMessage]);
      setInputText('');
      
      // Show typing indicator
      setIsTyping(true);
      
      // Simulate support response with random response
      setTimeout(() => {
        const randomResponse = supportResponses[Math.floor(Math.random() * supportResponses.length)];
        const supportResponse: Message = {
          id: (Date.now() + 1).toString(),
          text: randomResponse,
          sender: 'support',
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, supportResponse]);
        setIsTyping(false);
      }, 1500 + Math.random() * 1500); // Random delay between 1.5-3 seconds
    }
  };

  const handleQuickResponse = (response: string) => {
    setInputText(response);
  };

  return (
    <ThemedView style={[styles.container, { marginTop: 25 }]}>
      <View style={styles.header}>
        <ThemedText type="title" style={styles.headerTitle}>Live Chat Support</ThemedText>
      </View>

      <ScrollView style={styles.messagesContainer}>
        {messages.map((message) => (
          <View
            key={message.id}
            style={[
              styles.messageBubble,
              message.sender === 'user' ? styles.userMessage : styles.supportMessage,
            ]}
          >
            <ThemedText style={styles.messageText}>{message.text}</ThemedText>
            <ThemedText style={styles.timestamp}>
              {message.timestamp.toLocaleTimeString()}
            </ThemedText>
          </View>
        ))}
        
        {/* Typing Indicator */}
        {isTyping && (
          <View style={[styles.messageBubble, styles.supportMessage]}>
            <View style={styles.typingIndicator}>
              <View style={[styles.typingDot, { animationDelay: '0ms' }]} />
              <View style={[styles.typingDot, { animationDelay: '150ms' }]} />
              <View style={[styles.typingDot, { animationDelay: '300ms' }]} />
            </View>
          </View>
        )}
      </ScrollView>

      <View style={styles.inputContainer}>
        <View style={styles.textInputContainer}>
          <TextInput
            style={styles.textInput}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Type your message..."
            placeholderTextColor="#999"
            multiline
            maxLength={500}
          />
          <TouchableOpacity 
            style={[styles.sendButton, inputText.trim() ? styles.sendButtonActive : styles.sendButtonInactive]}
            onPress={sendMessage}
            disabled={!inputText.trim()}
          >
            <IconSymbol name="paperplane.fill" size={16} color="white" />
          </TouchableOpacity>
        </View>
        
        <View style={styles.quickRepliesContainer}>
          {quickResponses.map((response, index) => (
            <TouchableOpacity 
              key={index}
              style={styles.quickReply}
              onPress={() => handleQuickResponse(response)}
            >
              <ThemedText style={styles.quickReplyText}>{response}</ThemedText>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.bottomSection}>
        <ThemedText style={styles.statusText}>Status: Online</ThemedText>
        <ThemedText style={styles.waitTime}>Average wait time: 2 minutes</ThemedText>
        
        {/* Additional Support Options */}
        <View style={styles.supportLinksSection}>
          <ThemedText style={styles.supportLinksTitle}>Other Support Options:</ThemedText>
          <View style={styles.supportLinksContainer}>
            <TouchableOpacity style={styles.supportLink}>
              <ThemedText style={styles.supportLinkText}>📞 Phone Support</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity style={styles.supportLink}>
              <ThemedText style={styles.supportLinkText}>📧 Email Tracking</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity style={styles.supportLink}>
              <ThemedText style={styles.supportLinkText}>📚 Knowledge Base</ThemedText>
            </TouchableOpacity>
          </View>
        </View>
      </View>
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
  messagesContainer: {
    flex: 1,
    marginBottom: 16,
  },
  messageBubble: {
    padding: 12,
    borderRadius: 16,
    marginBottom: 8,
    maxWidth: '80%',
  },
  userMessage: {
    backgroundColor: '#007AFF',
    alignSelf: 'flex-end',
  },
  supportMessage: {
    backgroundColor: '#E5E5EA',
    alignSelf: 'flex-start',
  },
  messageText: {
    fontSize: 14,
  },
  timestamp: {
    fontSize: 10,
    opacity: 0.7,
    marginTop: 4,
  },
  inputContainer: {
    flexDirection: 'column',
    marginBottom: 16,
  },
  textInputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: '#F8F8F8',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    maxHeight: 100,
    paddingHorizontal: 8,
  },
  sendButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  sendButtonActive: {
    backgroundColor: '#007AFF',
  },
  sendButtonInactive: {
    backgroundColor: '#CCC',
  },
  quickRepliesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  quickReply: {
    backgroundColor: '#F0F0F0',
    padding: 8,
    borderRadius: 20,
    paddingHorizontal: 12,
  },
  quickReplyText: {
    fontSize: 12,
  },
  bottomSection: {
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
    paddingTop: 12,
  },
  statusText: {
    fontSize: 12,
    color: '#34C759',
    marginBottom: 4,
  },
  waitTime: {
    fontSize: 12,
    opacity: 0.7,
  },
  supportLinksSection: {
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
  supportLinksTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  supportLinksContainer: {
    flexDirection: 'column',
    gap: 8,
  },
  supportLink: {
    backgroundColor: '#F8F8F8',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  supportLinkText: {
    fontSize: 13,
    color: '#007AFF',
    fontWeight: '500',
  },
  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
  },
  typingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#999',
    marginHorizontal: 2,
  },
});
