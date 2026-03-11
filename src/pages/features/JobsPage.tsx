import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  TextInput,
  Modal,
  FlatList,
  ActivityIndicator,
  Alert,
} from 'react-native';

interface JobsPageProps {
  onBack: () => void;
}

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  remote: boolean;
  experience: string;
  salary: string;
  posted: string;
  applicants: number;
  logo: string;
  skills: string[];
  featured: boolean;
  urgent: boolean;
  description: string;
  applyUrl: string;
}

const JobsPage: React.FC<JobsPageProps> = ({ onBack }) => {
  const [selectedJobType, setSelectedJobType] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedJobs, setAppliedJobs] = useState(2);
  const [savedJobs, setSavedJobs] = useState<number[]>([1, 3]); // Track saved job IDs
  const [jobsList, setJobsList] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  // Fetch jobs on component mount and search
  useEffect(() => {
    fetchJobs();
  }, [searchQuery, selectedJobType]); // Trigger on search and filter change

  const fetchJobs = async () => {
    setLoading(true);
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      const allMockJobs = getMockJobs();
      
      // Filter jobs based on search query and job type
      let filteredJobs = allMockJobs;
      
      // Apply search filter
      if (searchQuery) {
        filteredJobs = filteredJobs.filter(job => 
          job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
          job.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))
        );
      }
      
      // Apply job type filter
      if (selectedJobType !== 'all') {
        filteredJobs = filteredJobs.filter(job => {
          switch (selectedJobType) {
            case 'remote':
              return job.remote;
            case 'fulltime':
              return job.type.includes('Full');
            case 'parttime':
              return job.type.includes('Part');
            case 'freelance':
              return job.type.includes('Freelance');
            case 'internship':
              return job.type.includes('Intern');
            default:
              return true;
          }
        });
      }
      
      setJobsList(filteredJobs);
    } catch (error) {
      console.error('Error fetching jobs:', error);
      setJobsList(getMockJobs());
    } finally {
      setLoading(false);
    }
  };

  const getMockJobs = (): Job[] => {
    return [
      {
        id: 1,
        title: 'Senior React Native Developer',
        company: 'TechCorp Solutions',
        location: 'Bangalore, Karnataka',
        type: 'Full Time',
        remote: true,
        experience: '5+ years',
        salary: '₹25-40 LPA',
        posted: '2 days ago',
        applicants: 45,
        logo: '🏢',
        skills: ['React Native', 'JavaScript', 'TypeScript'],
        featured: true,
        urgent: false,
        description: 'We are looking for an experienced React Native developer...',
        applyUrl: 'https://indeed.com/apply/1',
      },
      {
        id: 2,
        title: 'Product Manager',
        company: 'StartupHub Innovations',
        location: 'Mumbai, Maharashtra',
        type: 'Full Time',
        remote: false,
        experience: '3-5 years',
        salary: '₹20-30 LPA',
        posted: '1 day ago',
        applicants: 89,
        logo: '🚀',
        skills: ['Product Strategy', 'Analytics', 'Leadership'],
        featured: false,
        urgent: true,
        description: 'Join our dynamic team as a Product Manager...',
        applyUrl: 'https://indeed.com/apply/2',
      },
      {
        id: 3,
        title: 'UX/UI Designer',
        company: 'Design Studio Pro',
        location: 'Remote',
        type: 'Remote',
        remote: true,
        experience: '2-4 years',
        salary: '₹15-25 LPA',
        posted: '3 days ago',
        applicants: 67,
        logo: '🎨',
        skills: ['Figma', 'Adobe XD', 'Prototyping'],
        featured: false,
        urgent: false,
        description: 'Looking for a talented UX/UI Designer...',
        applyUrl: 'https://indeed.com/apply/3',
      },
      {
        id: 4,
        title: 'Data Scientist',
        company: 'AI Analytics Inc',
        location: 'Pune, Maharashtra',
        type: 'Full Time',
        remote: true,
        experience: '4-6 years',
        salary: '₹22-35 LPA',
        posted: '1 week ago',
        applicants: 123,
        logo: '📊',
        skills: ['Python', 'Machine Learning', 'SQL'],
        featured: true,
        urgent: false,
        description: 'We are seeking a skilled Data Scientist...',
        applyUrl: 'https://indeed.com/apply/4',
      },
      {
        id: 5,
        title: 'Marketing Manager',
        company: 'Growth Marketing Co',
        location: 'Delhi NCR',
        type: 'Full Time',
        remote: false,
        experience: '3-5 years',
        salary: '₹18-28 LPA',
        posted: '4 days ago',
        applicants: 78,
        logo: '📈',
        skills: ['Digital Marketing', 'SEO', 'Content Strategy'],
        featured: false,
        urgent: false,
        description: 'Looking for an experienced Marketing Manager...',
        applyUrl: 'https://indeed.com/apply/5',
      },
      {
        id: 6,
        title: 'Frontend Developer Intern',
        company: 'WebDev Academy',
        location: 'Remote',
        type: 'Internship',
        remote: true,
        experience: '0-1 year',
        salary: '₹10-15k/month',
        posted: '5 days ago',
        applicants: 234,
        logo: '💻',
        skills: ['HTML', 'CSS', 'JavaScript'],
        featured: false,
        urgent: false,
        description: 'Great opportunity for freshers to learn and grow...',
        applyUrl: 'https://indeed.com/apply/6',
      },
    ];
  };

  const handleSaveJob = (jobId: number) => {
    if (savedJobs.includes(jobId)) {
      setSavedJobs(savedJobs.filter(id => id !== jobId));
      Alert.alert('Job Removed', 'Job has been removed from saved jobs');
    } else {
      setSavedJobs([...savedJobs, jobId]);
      Alert.alert('Job Saved', 'Job has been added to saved jobs');
    }
  };

  const handleApplyJob = (job: Job) => {
    setSelectedJob(job);
    setShowAboutModal(true);
  };

  const handleConfirmApply = () => {
    if (selectedJob) {
      setAppliedJobs(appliedJobs + 1);
      Alert.alert(
        '✅ Application Successful!',
        `You have successfully applied for ${selectedJob.title} at ${selectedJob.company}`,
        [
          { text: 'OK', onPress: () => {
            setShowAboutModal(false);
            setSelectedJob(null);
          }}
        ]
      );
    }
  };

  const renderJobItem = ({ item }: { item: Job }) => (
    <TouchableOpacity style={styles.jobCard}>
      <View style={styles.jobHeader}>
        <View style={styles.companyInfo}>
          <View style={styles.companyLogoSmall}>
            <Text style={styles.companyLogoPlaceholderSmall}>{item.logo}</Text>
          </View>
          <View style={styles.companyDetails}>
            <Text style={styles.companyNameText}>{item.company}</Text>
            <Text style={styles.jobLocation}>{item.location}</Text>
          </View>
        </View>
        <TouchableOpacity 
          style={styles.saveButton}
          onPress={() => handleSaveJob(item.id)}
        >
          <Text style={[
            styles.saveIcon,
            savedJobs.includes(item.id) && styles.saveIconActive
          ]}>
            {savedJobs.includes(item.id) ? '🔖' : '📌'}
          </Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.jobContent}>
        <View style={styles.jobTitleRow}>
          <Text style={styles.jobTitle}>{item.title}</Text>
          {item.featured && (
            <View style={styles.featuredBadge}>
              <Text style={styles.featuredText}>Featured</Text>
            </View>
          )}
          {item.urgent && (
            <View style={styles.urgentBadge}>
              <Text style={styles.urgentText}>Urgent</Text>
            </View>
          )}
        </View>
        
        <View style={styles.jobMeta}>
          <View style={styles.jobTypeContainer}>
            <Text style={styles.jobType}>{item.type}</Text>
          </View>
          {item.remote && (
            <View style={styles.remoteContainer}>
              <Text style={styles.remote}>🏠 Remote</Text>
            </View>
          )}
        </View>
        
        <View style={styles.jobDetails}>
          <Text style={styles.experience}>💼 {item.experience}</Text>
          <Text style={styles.salary}>💰 {item.salary}</Text>
        </View>
        
        <View style={styles.skillsContainer}>
          {item.skills.map((skill: string, index: number) => (
            <View key={index} style={styles.skillBadge}>
              <Text style={styles.skillText}>{skill}</Text>
            </View>
          ))}
        </View>
        
        <View style={styles.jobFooter}>
          <Text style={styles.postedTime}>📅 {item.posted}</Text>
          <Text style={styles.applicants}>👥 {item.applicants} applicants</Text>
        </View>
      </View>
      
      <View style={styles.jobActions}>
        <TouchableOpacity 
          style={styles.quickApplyButton}
          onPress={() => handleApplyJob(item)}
        >
          <Text style={styles.quickApplyText}>Quick Apply</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.viewDetailsButton}>
          <Text style={styles.viewDetailsText}>View Details</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0077b5" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Jobs</Text>
          <Text style={styles.headerSubtitle}>{appliedJobs} Applied</Text>
        </View>
        <TouchableOpacity style={styles.filterButton} onPress={() => setShowFilters(true)}>
          <Text style={styles.filterIcon}>⚙️</Text>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search for jobs, companies, or skills..."
            placeholderTextColor="#7f8c8d"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          <TouchableOpacity style={styles.searchButton}>
            <Text style={styles.searchButtonText}>Search</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Job Types */}
      <View style={styles.jobTypesSection}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {['all', 'remote', 'fulltime', 'parttime', 'freelance', 'internship'].map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.jobTypeCard,
                selectedJobType === type && styles.jobTypeCardActive,
              ]}
              onPress={() => setSelectedJobType(type)}
            >
              <Text style={[
                styles.jobTypeName,
                selectedJobType === type && styles.jobTypeNameActive,
              ]}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Jobs List */}
      <View style={styles.jobsSection}>
        <Text style={styles.sectionTitle}>Recommended Jobs</Text>
        
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#0077b5" />
            <Text style={styles.loadingText}>Loading jobs...</Text>
          </View>
        ) : (
          <FlatList
            data={jobsList}
            renderItem={renderJobItem}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.jobsListContainer}
          />
        )}
      </View>

      {/* About Modal */}
      <Modal
        visible={showAboutModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowAboutModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.aboutModal}>
            <View style={styles.aboutHeader}>
              <Text style={styles.aboutTitle}>About This Job</Text>
              <TouchableOpacity onPress={() => setShowAboutModal(false)}>
                <Text style={styles.closeIcon}>✕</Text>
              </TouchableOpacity>
            </View>
            
            {selectedJob && (
              <View style={styles.aboutContent}>
                <View style={styles.aboutJobHeader}>
                  <View style={styles.aboutCompanyLogo}>
                    <Text style={styles.aboutCompanyLogoPlaceholder}>{selectedJob.logo}</Text>
                  </View>
                  <View style={styles.aboutCompanyInfo}>
                    <Text style={styles.aboutJobTitle}>{selectedJob.title}</Text>
                    <Text style={styles.aboutCompanyName}>{selectedJob.company}</Text>
                    <Text style={styles.aboutJobLocation}>{selectedJob.location}</Text>
                  </View>
                </View>
                
                <View style={styles.aboutJobDetails}>
                  <View style={styles.aboutDetailRow}>
                    <Text style={styles.aboutDetailLabel}>Job Type:</Text>
                    <Text style={styles.aboutDetailValue}>{selectedJob.type}</Text>
                  </View>
                  <View style={styles.aboutDetailRow}>
                    <Text style={styles.aboutDetailLabel}>Experience:</Text>
                    <Text style={styles.aboutDetailValue}>{selectedJob.experience}</Text>
                  </View>
                  <View style={styles.aboutDetailRow}>
                    <Text style={styles.aboutDetailLabel}>Salary:</Text>
                    <Text style={styles.aboutDetailValue}>{selectedJob.salary}</Text>
                  </View>
                  <View style={styles.aboutDetailRow}>
                    <Text style={styles.aboutDetailLabel}>Posted:</Text>
                    <Text style={styles.aboutDetailValue}>{selectedJob.posted}</Text>
                  </View>
                  <View style={styles.aboutDetailRow}>
                    <Text style={styles.aboutDetailLabel}>Applicants:</Text>
                    <Text style={styles.aboutDetailValue}>{selectedJob.applicants} people</Text>
                  </View>
                </View>
                
                <View style={styles.aboutSkillsSection}>
                  <Text style={styles.aboutSkillsTitle}>Required Skills</Text>
                  <View style={styles.aboutSkillsContainer}>
                    {selectedJob.skills.map((skill: string, index: number) => (
                      <View key={index} style={styles.aboutSkillBadge}>
                        <Text style={styles.aboutSkillText}>{skill}</Text>
                      </View>
                    ))}
                  </View>
                </View>
                
                <View style={styles.aboutDescription}>
                  <Text style={styles.aboutDescriptionTitle}>Job Description</Text>
                  <Text style={styles.aboutDescriptionText}>{selectedJob.description}</Text>
                </View>
                
                <View style={styles.aboutActions}>
                  <TouchableOpacity 
                    style={styles.aboutApplyButton}
                    onPress={handleConfirmApply}
                  >
                    <Text style={styles.aboutApplyButtonText}>Apply Now</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={styles.aboutSaveButton}
                    onPress={() => handleSaveJob(selectedJob.id)}
                  >
                    <Text style={styles.aboutSaveButtonText}>
                      {savedJobs.includes(selectedJob.id) ? 'Saved' : 'Save Job'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#0077b5',
  },
  backButton: {
    padding: 8,
    marginTop: 20,
  },
  backIcon: {
    fontSize: 24,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#ffffff',
    opacity: 0.8,
  },
  filterButton: {
    padding: 8,
  },
  filterIcon: {
    fontSize: 18,
    color: '#ffffff',
  },
  searchSection: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#f8f9fa',
  },
  searchContainer: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#2c3e50',
  },
  searchButton: {
    backgroundColor: '#0077b5',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
    marginLeft: 10,
  },
  searchButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  jobTypesSection: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#ffffff',
  },
  jobTypeCard: {
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
  },
  jobTypeCardActive: {
    backgroundColor: '#0077b5',
  },
  jobTypeName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#7f8c8d',
  },
  jobTypeNameActive: {
    color: '#ffffff',
  },
  jobsSection: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#7f8c8d',
  },
  jobsListContainer: {
    paddingBottom: 20,
  },
  jobCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    padding: 15,
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  companyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  companyLogoSmall: {
    width: 40,
    height: 40,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  companyLogoPlaceholderSmall: {
    fontSize: 16,
  },
  companyDetails: {
    flex: 1,
  },
  companyNameText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 2,
  },
  jobLocation: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  saveButton: {
    padding: 8,
  },
  saveIcon: {
    fontSize: 16,
    color: '#7f8c8d',
  },
  saveIconActive: {
    color: '#0077b5',
  },
  jobContent: {
    marginBottom: 12,
  },
  jobTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  jobTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    flex: 1,
    marginRight: 8,
  },
  featuredBadge: {
    backgroundColor: '#0077b5',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginBottom: 4,
  },
  featuredText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  urgentBadge: {
    backgroundColor: '#e74c3c',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    marginBottom: 4,
  },
  urgentText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  jobMeta: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  jobTypeContainer: {
    backgroundColor: '#e3f2fd',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 8,
  },
  jobType: {
    fontSize: 12,
    color: '#1976d2',
    fontWeight: '600',
  },
  remoteContainer: {
    backgroundColor: '#e8f5e8',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  remote: {
    fontSize: 12,
    color: '#27ae60',
    fontWeight: '600',
  },
  jobDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  experience: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  salary: {
    fontSize: 12,
    color: '#27ae60',
    fontWeight: '600',
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  skillBadge: {
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 6,
    marginBottom: 4,
  },
  skillText: {
    fontSize: 12,
    color: '#2c3e50',
    fontWeight: '600',
  },
  jobFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  postedTime: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  applicants: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  jobActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickApplyButton: {
    backgroundColor: '#0077b5',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    flex: 1,
    marginRight: 8,
    alignItems: 'center',
  },
  quickApplyText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  viewDetailsButton: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    flex: 1,
    marginLeft: 8,
    alignItems: 'center',
  },
  viewDetailsText: {
    color: '#2c3e50',
    fontSize: 14,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  aboutModal: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 20,
    maxHeight: '75%',
    width: '90%',
    maxWidth: 450,
    position: 'absolute',
    top: '12%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  aboutHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  aboutTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  aboutContent: {
    flex: 1,
  },
  aboutJobHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  aboutCompanyLogo: {
    width: 60,
    height: 60,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  aboutCompanyLogoPlaceholder: {
    fontSize: 24,
  },
  aboutCompanyInfo: {
    flex: 1,
  },
  aboutJobTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  aboutCompanyName: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 2,
  },
  aboutJobLocation: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  aboutActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  aboutApplyButton: {
    backgroundColor: '#0077b5',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 20,
    flex: 1,
    marginRight: 10,
    alignItems: 'center',
  },
  aboutApplyButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  aboutSaveButton: {
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 20,
    flex: 1,
    marginLeft: 10,
    alignItems: 'center',
  },
  aboutSaveButtonText: {
    color: '#2c3e50',
    fontSize: 16,
    fontWeight: 'bold',
  },
  closeIcon: {
    fontSize: 20,
    color: '#7f8c8d',
  },
  aboutJobDetails: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  aboutDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  aboutDetailLabel: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: '600',
  },
  aboutDetailValue: {
    fontSize: 14,
    color: '#2c3e50',
    fontWeight: '600',
  },
  aboutSkillsSection: {
    marginBottom: 16,
  },
  aboutSkillsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  aboutSkillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  aboutSkillBadge: {
    backgroundColor: '#e3f2fd',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 6,
    marginBottom: 4,
  },
  aboutSkillText: {
    fontSize: 12,
    color: '#1976d2',
    fontWeight: '600',
  },
  aboutDescription: {
    marginBottom: 20,
  },
  aboutDescriptionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  aboutDescriptionText: {
    fontSize: 14,
    color: '#7f8c8d',
    lineHeight: 20,
  },
});

export default JobsPage;
