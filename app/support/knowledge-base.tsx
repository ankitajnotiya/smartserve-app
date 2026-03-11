import { StyleSheet, View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { useState } from 'react';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

interface Article {
  id: string;
  title: string;
  category: string;
  description: string;
  views: number;
  helpful: number;
  lastUpdated: Date;
  tags: string[];
}

interface Category {
  id: string;
  name: string;
  icon: string;
  articleCount: number;
  color: string;
}

export default function KnowledgeBaseScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories: Category[] = [
    { id: '1', name: 'Getting Started', icon: 'play.circle', articleCount: 12, color: '#007AFF' },
    { id: '2', name: 'Account', icon: 'person.circle', articleCount: 8, color: '#34C759' },
    { id: '3', name: 'Billing', icon: 'creditcard', articleCount: 15, color: '#FF9500' },
    { id: '4', name: 'Technical', icon: 'gear', articleCount: 20, color: '#FF3B30' },
    { id: '5', name: 'Security', icon: 'lock', articleCount: 6, color: '#AF52DE' },
    { id: '6', name: 'Features', icon: 'star', articleCount: 10, color: '#5856D6' },
  ];

  const articles: Article[] = [
    {
      id: '1',
      title: 'How to Create Your Account',
      category: 'Getting Started',
      description: 'Learn step-by-step how to create and set up your account for the first time.',
      views: 1250,
      helpful: 89,
      lastUpdated: new Date('2024-01-15'),
      tags: ['beginner', 'setup', 'account'],
    },
    {
      id: '2',
      title: 'Resetting Your Password',
      category: 'Account',
      description: 'Forgot your password? Follow these simple steps to reset it securely.',
      views: 890,
      helpful: 95,
      lastUpdated: new Date('2024-01-14'),
      tags: ['password', 'security', 'recovery'],
    },
    {
      id: '3',
      title: 'Understanding Your Billing Statement',
      category: 'Billing',
      description: 'Detailed guide on how to read and understand your monthly billing statement.',
      views: 567,
      helpful: 78,
      lastUpdated: new Date('2024-01-13'),
      tags: ['billing', 'statement', 'payment'],
    },
    {
      id: '4',
      title: 'Troubleshooting App Crashes',
      category: 'Technical',
      description: 'Common causes of app crashes and how to fix them quickly.',
      views: 432,
      helpful: 82,
      lastUpdated: new Date('2024-01-12'),
      tags: ['crash', 'troubleshooting', 'bug'],
    },
    {
      id: '5',
      title: 'Two-Factor Authentication Setup',
      category: 'Security',
      description: 'Enhance your account security with two-factor authentication.',
      views: 234,
      helpful: 91,
      lastUpdated: new Date('2024-01-11'),
      tags: ['2FA', 'security', 'authentication'],
    },
    {
      id: '6',
      title: 'Advanced Features Overview',
      category: 'Features',
      description: 'Discover advanced features that can enhance your experience.',
      views: 189,
      helpful: 76,
      lastUpdated: new Date('2024-01-10'),
      tags: ['features', 'advanced', 'tutorial'],
    },
  ];

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const popularArticles = articles.slice(0, 3);

  return (
    <ThemedView style={[styles.container, { marginTop: 25 }]}>
      <View style={styles.header}>
        <IconSymbol name="book" size={24} color="#007AFF" />
        <ThemedText type="title" style={styles.headerTitle}>Knowledge Base</ThemedText>
      </View>

      <View style={styles.searchContainer}>
        <IconSymbol name="magnifyingglass" size={16} color="#8E8E93" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search articles..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#8E8E93"
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.quickAction}>
            <IconSymbol name="questionmark.circle" size={20} color="#007AFF" />
            <ThemedText style={styles.quickActionText}>Quick Help</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickAction}>
            <IconSymbol name="video" size={20} color="#007AFF" />
            <ThemedText style={styles.quickActionText}>Video Tutorials</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickAction}>
            <IconSymbol name="doc.text" size={20} color="#007AFF" />
            <ThemedText style={styles.quickActionText}>User Guides</ThemedText>
          </TouchableOpacity>
        </View>

        <ThemedText type="subtitle" style={styles.sectionTitle}>Categories</ThemedText>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryCard,
                selectedCategory === category.name && styles.selectedCategoryCard,
                { borderLeftColor: category.color }
              ]}
              onPress={() => setSelectedCategory(selectedCategory === category.name ? null : category.name)}
            >
              <IconSymbol name={category.icon} size={20} color={category.color} />
              <ThemedText style={styles.categoryName}>{category.name}</ThemedText>
              <ThemedText style={styles.articleCount}>{category.articleCount} articles</ThemedText>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <ThemedText type="subtitle" style={styles.sectionTitle}>
          {selectedCategory ? `${selectedCategory} Articles` : 'Popular Articles'}
        </ThemedText>
        
        {(selectedCategory ? filteredArticles : popularArticles).map((article) => (
          <View key={article.id} style={styles.articleCard}>
            <View style={styles.articleHeader}>
              <ThemedText type="defaultSemiBold" style={styles.articleTitle}>
                {article.title}
              </ThemedText>
              <View style={styles.articleMeta}>
                <View style={styles.metaItem}>
                  <IconSymbol name="eye" size={12} color="#8E8E93" />
                  <ThemedText style={styles.metaText}>{article.views}</ThemedText>
                </View>
                <View style={styles.metaItem}>
                  <IconSymbol name="hand.thumbsup" size={12} color="#34C759" />
                  <ThemedText style={styles.metaText}>{article.helpful}%</ThemedText>
                </View>
              </View>
            </View>
            
            <ThemedText style={styles.articleDescription} numberOfLines={2}>
              {article.description}
            </ThemedText>
            
            <View style={styles.articleFooter}>
              <View style={styles.tagsContainer}>
                {article.tags.slice(0, 2).map((tag, index) => (
                  <View key={index} style={styles.tag}>
                    <ThemedText style={styles.tagText}>{tag}</ThemedText>
                  </View>
                ))}
              </View>
              <ThemedText style={styles.updateDate}>
                Updated {article.lastUpdated.toLocaleDateString()}
              </ThemedText>
            </View>
            
            <TouchableOpacity style={styles.readButton}>
              <ThemedText style={styles.readButtonText}>Read Article</ThemedText>
              <IconSymbol name="chevron.right" size={16} color="#007AFF" />
            </TouchableOpacity>
          </View>
        ))}

        <View style={styles.contactSection}>
          <ThemedText type="subtitle" style={styles.contactTitle}>Still Need Help?</ThemedText>
          <View style={styles.contactCard}>
            <IconSymbol name="person.crop.circle" size={24} color="#007AFF" />
            <View style={styles.contactInfo}>
              <ThemedText style={styles.contactTitleText}>Contact Support Team</ThemedText>
              <ThemedText style={styles.contactDescription}>
                Can't find what you're looking for? Our support team is here to help.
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
              <ThemedText style={styles.supportLinkText}>📧 Email Tracking</ThemedText>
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F2F2F7',
    borderRadius: 10,
    paddingHorizontal: 12,
    marginBottom: 20,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  quickAction: {
    flex: 1,
    backgroundColor: '#F8F8F8',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  quickActionText: {
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },
  sectionTitle: {
    marginBottom: 16,
    fontFamily: Fonts.rounded,
  },
  categoriesContainer: {
    marginBottom: 20,
  },
  categoryCard: {
    backgroundColor: '#F8F8F8',
    padding: 16,
    borderRadius: 8,
    marginRight: 12,
    minWidth: 120,
    borderLeftWidth: 4,
  },
  selectedCategoryCard: {
    backgroundColor: '#E3F2FD',
  },
  categoryName: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 4,
  },
  articleCount: {
    fontSize: 12,
    opacity: 0.7,
  },
  articleCard: {
    backgroundColor: '#F8F8F8',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  articleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  articleTitle: {
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
  },
  articleMeta: {
    flexDirection: 'column',
    alignItems: 'flex-end',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  metaText: {
    fontSize: 11,
    opacity: 0.7,
    marginLeft: 4,
  },
  articleDescription: {
    fontSize: 14,
    opacity: 0.8,
    marginBottom: 12,
    lineHeight: 20,
  },
  articleFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  tagsContainer: {
    flexDirection: 'row',
  },
  tag: {
    backgroundColor: '#E5E5EA',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginRight: 6,
  },
  tagText: {
    fontSize: 10,
  },
  updateDate: {
    fontSize: 11,
    opacity: 0.7,
  },
  readButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
  },
  readButtonText: {
    color: '#007AFF',
    marginRight: 8,
    fontSize: 14,
  },
  contactSection: {
    marginTop: 24,
    marginBottom: 20,
  },
  contactTitle: {
    marginBottom: 16,
    fontFamily: Fonts.rounded,
  },
  contactCard: {
    flexDirection: 'row',
    backgroundColor: '#E3F2FD',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  contactInfo: {
    flex: 1,
    marginLeft: 12,
  },
  contactTitleText: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  contactDescription: {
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
});
