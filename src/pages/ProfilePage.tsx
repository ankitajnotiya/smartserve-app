import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  TextInput,
  Image,
  Platform,
  Alert,
  Modal,
  FlatList,
} from 'react-native';

const ProfilePage: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const handleHomePress = () => {
    onBack(); // This will go back to home
  };

  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    state: '',
    description: '',
  });

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    phone: '',
    state: '',
    location: '',
    description: '',
  });

  const [services, setServices] = useState([
    { id: 1, name: 'Cleaning' },
    { id: 2, name: 'Electrician' },
    { id: 3, name: 'Plumbing' },
  ]);

  const [showServiceModal, setShowServiceModal] = useState(false);
  const [newService, setNewService] = useState('');
  const [showStateDropdown, setShowStateDropdown] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [showGalleryModal, setShowGalleryModal] = useState(false);

  // Mock gallery images - in real app, you'd get these from device storage
  const galleryImages = [
    { id: 1, uri: 'https://picsum.photos/seed/gallery1/300/300.jpg', name: 'Image 1' },
    { id: 2, uri: 'https://picsum.photos/seed/gallery2/300/300.jpg', name: 'Image 2' },
    { id: 3, uri: 'https://picsum.photos/seed/gallery3/300/300.jpg', name: 'Image 3' },
    { id: 4, uri: 'https://picsum.photos/seed/gallery4/300/300.jpg', name: 'Image 4' },
    { id: 5, uri: 'https://picsum.photos/seed/gallery5/300/300.jpg', name: 'Image 5' },
    { id: 6, uri: 'https://picsum.photos/seed/gallery6/300/300.jpg', name: 'Image 6' },
    { id: 7, uri: 'https://picsum.photos/seed/gallery7/300/300.jpg', name: 'Image 7' },
    { id: 8, uri: 'https://picsum.photos/seed/gallery8/300/300.jpg', name: 'Image 8' },
    { id: 9, uri: 'https://picsum.photos/seed/gallery9/300/300.jpg', name: 'Image 9' },
    { id: 10, uri: 'https://picsum.photos/seed/gallery10/300/300.jpg', name: 'Image 10' },
    { id: 11, uri: 'https://picsum.photos/seed/gallery11/300/300.jpg', name: 'Image 11' },
    { id: 12, uri: 'https://picsum.photos/seed/gallery12/300/300.jpg', name: 'Image 12' },
  ];

  const validateForm = () => {
    let newErrors = { ...errors };
    let isValid = true;

    if (!profileData.name.trim()) {
      newErrors.name = 'Name is required';
      isValid = false;
    } else {
      newErrors.name = '';
    }

    if (!profileData.email.trim()) {
      newErrors.email = 'Email is required';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profileData.email)) {
      newErrors.email = 'Please enter a valid email';
      isValid = false;
    } else {
      newErrors.email = '';
    }

    if (!profileData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
      isValid = false;
    } else {
      newErrors.phone = '';
    }

    if (!profileData.state.trim()) {
      newErrors.state = 'State is required';
      isValid = false;
    } else {
      newErrors.state = '';
    }

    if (!profileData.location.trim()) {
      newErrors.location = 'Location is required';
      isValid = false;
    } else {
      newErrors.location = '';
    }

    if (!profileData.description.trim()) {
      newErrors.description = 'Description is required';
      isValid = false;
    } else {
      newErrors.description = '';
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleInputChange = (field: string, value: string) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const states = [
    'Madhya Pradesh',
    'Uttar Pradesh', 
    'Rajasthan',
    'Jharkhand',
    'Bihar',
    'Gujarat',
    'Maharashtra',
    'Punjab',
    'Haryana',
    'Delhi',
    'Karnataka',
    'Tamil Nadu',
    'Kerala',
    'West Bengal',
    'Odisha',
    'Andhra Pradesh',
    'Telangana',
    'Uttarakhand',
    'Himachal Pradesh',
    'Punjab',
    'Chhattisgarh',
    'Goa',
    'Assam',
    'Sikkim',
    'Meghalaya',
    'Tripura',
    'Mizoram',
    'Manipur',
    'Nagaland',
    'Arunachal Pradesh'
  ];

  // Simulate image upload - in real app, you'd use ImagePicker
  const handleProfileUpload = () => {
    Alert.alert(
      'Profile Photo',
      'Choose an option',
      [
        { 
          text: 'Take Photo', 
          onPress: () => {
            // Simulate taking a photo
            const mockImageUrl = 'https://picsum.photos/seed/profile123/200/200.jpg';
            setProfileImage(mockImageUrl);
            Alert.alert('Success', 'Photo uploaded successfully!');
          }
        },
        { 
          text: 'Choose from Gallery', 
          onPress: () => {
            setShowGalleryModal(true);
          }
        },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  const handleImageSelect = (imageUri: string) => {
    setProfileImage(imageUri);
    setShowGalleryModal(false);
    Alert.alert('Success', 'Photo uploaded successfully!');
  };

  const handleRemoveProfile = () => {
    Alert.alert(
      'Remove Photo',
      'Are you sure you want to remove your profile photo?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Remove', 
          onPress: () => {
            setProfileImage(null);
            Alert.alert('Success', 'Photo removed successfully!');
          }
        }
      ]
    );
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Text key={i} style={styles.star}>★</Text>
      );
    }
    
    if (hasHalfStar) {
      stars.push(
        <Text key="half" style={styles.star}>☆</Text>
      );
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <Text key={`empty-${i}`} style={styles.emptyStar}>☆</Text>
      );
    }
    
    return stars;
  };

  const handleAddService = () => {
    if (newService.trim()) {
      const newServiceItem = {
        id: Date.now(),
        name: newService.trim()
      };
      setServices([...services, newServiceItem]);
      setNewService('');
      setShowServiceModal(false);
      Alert.alert('Success', 'Service added successfully!');
    }
  };

  const handleDeleteService = (serviceId: number) => {
    Alert.alert(
      'Delete Service',
      'Are you sure you want to delete this service?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          onPress: () => {
            setServices(services.filter(service => service.id !== serviceId));
            Alert.alert('Success', 'Service deleted successfully!');
          }
        }
      ]
    );
  };

  const handleStateSelect = (state: string) => {
    setProfileData(prev => ({ ...prev, state }));
    setShowStateDropdown(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2c3e50" />
      
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Profile</Text>
          <TouchableOpacity style={styles.homeButton} onPress={handleHomePress}>
            <Text style={styles.homeButtonText}>🏠</Text>
          </TouchableOpacity>
        </View>

        {/* Profile Section */}
        <View style={styles.profileSection}>
          <View style={styles.profileImageContainer}>
            {profileImage ? (
              <>
                <Image 
                  source={{ uri: profileImage }}
                  style={styles.profileImage}
                />
                <TouchableOpacity style={styles.cameraButton} onPress={handleProfileUpload}>
                  <Text style={styles.cameraIcon}>📷</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.removeButton} onPress={handleRemoveProfile}>
                  <Text style={styles.removeIcon}>×</Text>
                </TouchableOpacity>
              </>
            ) : (
              <>
                <View style={styles.profileIcon}>
                  <Text style={styles.profileIconText}>JD</Text>
                </View>
                <TouchableOpacity style={styles.cameraButton} onPress={handleProfileUpload}>
                  <Text style={styles.cameraIcon}>📷</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
          
          <View style={styles.ratingContainer}>
            <View style={styles.starsContainer}>
              {renderStars(4.5)}
            </View>
            <Text style={styles.reviewsText}>48 Reviews</Text>
          </View>
        </View>

        {/* Profile Form */}
        <View style={styles.formContainer}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Name</Text>
            <TextInput
              style={[styles.input, errors.name && styles.inputError]}
              placeholder="Enter your name"
              value={profileData.name}
              onChangeText={(value) => handleInputChange('name', value)}
            />
            {errors.name ? <Text style={styles.errorText}>{errors.name}</Text> : null}
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={[styles.input, errors.email && styles.inputError]}
              placeholder="Enter your email"
              value={profileData.email}
              onChangeText={(value) => handleInputChange('email', value)}
              keyboardType="email-address"
            />
            {errors.email ? <Text style={styles.errorText}>{errors.email}</Text> : null}
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Number</Text>
            <TextInput
              style={[styles.input, errors.phone && styles.inputError]}
              placeholder="Enter your phone number"
              value={profileData.phone}
              onChangeText={(value) => handleInputChange('phone', value)}
              keyboardType="phone-pad"
            />
            {errors.phone ? <Text style={styles.errorText}>{errors.phone}</Text> : null}
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>State</Text>
            <TouchableOpacity 
              style={[styles.input, styles.dropdownInput, errors.state && styles.inputError]}
              onPress={() => setShowStateDropdown(!showStateDropdown)}
            >
              <Text style={styles.dropdownText}>
                {profileData.state || 'Select State'}
              </Text>
              <Text style={styles.dropdownArrow}>▼</Text>
            </TouchableOpacity>
            {errors.state ? <Text style={styles.errorText}>{errors.state}</Text> : null}
            
            {showStateDropdown && (
              <View style={styles.dropdownContainer}>
                <ScrollView style={styles.dropdownScroll} showsVerticalScrollIndicator={false}>
                  {states.map((state) => (
                    <TouchableOpacity
                      key={state}
                      style={styles.dropdownItem}
                      onPress={() => {
                        handleInputChange('state', state);
                        setShowStateDropdown(false);
                      }}
                    >
                      <Text style={styles.dropdownItemText}>{state}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            )}
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Location</Text>
            <TextInput
              style={[styles.input, styles.locationInput, errors.location && styles.inputError]}
              placeholder="Enter your location"
              value={profileData.location}
              onChangeText={(value) => handleInputChange('location', value)}
              multiline
            />
            {errors.location ? <Text style={styles.errorText}>{errors.location}</Text> : null}
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Services</Text>
            <View style={styles.servicesContainer}>
              {services.map((service) => (
                <View key={service.id} style={styles.serviceTag}>
                  <Text style={styles.serviceText}>{service.name}</Text>
                  <TouchableOpacity style={styles.removeService} onPress={() => handleDeleteService(service.id)}>
                    <Text style={styles.removeIcon}>×</Text>
                  </TouchableOpacity>
                </View>
              ))}
              <TouchableOpacity style={styles.addServiceButton} onPress={() => setShowServiceModal(true)}>
                <Text style={styles.addServiceText}>+ Add new Service</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Description</Text>
            <TextInput
              style={[styles.input, styles.descriptionInput, errors.description && styles.inputError]}
              value={profileData.description}
              onChangeText={(value) => handleInputChange('description', value)}
              placeholder="Tell us about yourself and your services..."
              multiline
              numberOfLines={4}
            />
            {errors.description ? <Text style={styles.errorText}>{errors.description}</Text> : null}
          </View>

          <TouchableOpacity style={styles.editButton} onPress={() => {
            if (validateForm()) {
              Alert.alert('Success', 'Profile updated successfully!');
            }
          }}>
            <Text style={styles.editButtonText}>Edit profile</Text>
          </TouchableOpacity>
        </View>

        {/* Add Service Modal */}
        <Modal
          visible={showServiceModal}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setShowServiceModal(false)}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setShowServiceModal(false)}
          >
            <View style={styles.modalContainer}>
              <Text style={styles.modalTitle}>Add New Service</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="Enter service name"
                value={newService}
                onChangeText={setNewService}
                autoFocus
              />
              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={[styles.modalButton, styles.cancelButton]}
                  onPress={() => setShowServiceModal(false)}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modalButton, styles.addButton]}
                  onPress={handleAddService}
                >
                  <Text style={styles.addButtonText}>Add</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        </Modal>

        {/* Gallery Modal */}
        <Modal
          visible={showGalleryModal}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setShowGalleryModal(false)}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={() => setShowGalleryModal(false)}
          >
            <View style={styles.galleryContainer}>
              <Text style={styles.galleryTitle}>Select Photo</Text>
              <FlatList
                data={galleryImages}
                numColumns={3}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={styles.galleryItem}
                    onPress={() => handleImageSelect(item.uri)}
                  >
                    <Image source={{ uri: item.uri }} style={styles.galleryImage} />
                  </TouchableOpacity>
                )}
                showsVerticalScrollIndicator={false}
              />
            </View>
          </TouchableOpacity>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContainer: {
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginTop: 15,
  },
  backButtonText: {
    fontSize: 16,
    color: '#947550',
    fontWeight: '600',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginLeft: 20,
    flex: 1,
    textAlign: 'center',
  },
  homeButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginTop: 15,
  },
  homeButtonText: {
    fontSize: 16,
    color: '#947550',
    fontWeight: '600',
  },
  profileSection: {
    backgroundColor: '#ffffff',
    paddingVertical: 40,
    alignItems: 'center',
    marginTop: 20,
  },
  profileImageContainer: {
    position: 'relative',
    marginBottom: 20,
  },
  profileIcon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#947550',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileIconText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#f0f0f0',
  },
  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#947550',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#ffffff',
  },
  removeButton: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#e74c3c',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  removeIcon: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  cameraIcon: {
    fontSize: 16,
    color: '#ffffff',
  },
  ratingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  starsContainer: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  star: {
    fontSize: 20,
    color: '#FFD700',
    marginRight: 2,
  },
  emptyStar: {
    fontSize: 20,
    color: '#FFD700',
    marginRight: 2,
  },
  reviewsText: {
    fontSize: 16,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  formContainer: {
    padding: 40,
    marginTop: 20,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#ffffff',
    color: '#2c3e50',
  },
  inputError: {
    borderColor: '#e74c3c',
    borderWidth: 2,
  },
  errorText: {
    color: '#e74c3c',
    fontSize: 12,
    marginTop: 4,
  },
  locationInput: {
    height: 80,
    textAlignVertical: 'top',
  },
  descriptionInput: {
    height: 120,
    textAlignVertical: 'top',
  },
  servicesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  serviceTag: {
    backgroundColor: '#947550',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  serviceText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
    marginRight: 8,
  },
  removeService: {
    marginLeft: 4,
  },
  removeIcon: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  addServiceButton: {
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#947550',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  addServiceText: {
    color: '#947550',
    fontSize: 14,
    fontWeight: '500',
  },
  editButton: {
    backgroundColor: '#947550',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  editButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  // Dropdown styles
  dropdownInput: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownText: {
    color: '#2c3e50',
    fontSize: 16,
  },
  dropdownArrow: {
    color: '#7f8c8d',
    fontSize: 12,
  },
  dropdownContainer: {
    position: 'absolute',
    top: 60,
    left: 0,
    right: 0,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    maxHeight: 200,
    zIndex: 1000,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  dropdownScroll: {
    maxHeight: 200,
  },
  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  dropdownItemText: {
    fontSize: 16,
    color: '#2c3e50',
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    width: '90%',
    maxWidth: 400,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
    textAlign: 'center',
  },
  modalInput: {
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  cancelButtonText: {
    color: '#7f8c8d',
    fontSize: 16,
    fontWeight: '600',
  },
  addButton: {
    backgroundColor: '#947550',
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  // Gallery styles
  galleryContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    width: '90%',
    maxHeight: '80%',
  },
  galleryTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
    textAlign: 'center',
  },
  galleryItem: {
    flex: 1,
    margin: 4,
    borderRadius: 8,
    overflow: 'hidden',
  },
  galleryImage: {
    width: '100%',
    height: 100,
    borderRadius: 8,
  },
});

export default ProfilePage;
