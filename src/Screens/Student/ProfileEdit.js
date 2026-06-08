import {
  View,
  Text,
  StatusBar,
  Image,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
  Alert,
  Platform,
  PermissionsAndroid,
  BackHandler,
  StyleSheet,
  KeyboardAvoidingView,
  ActivityIndicator,
} from 'react-native';

import React, {useState, useEffect} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import {useNavigation} from '@react-navigation/native';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import {rHeight, rWidth} from '../../Themes/pixalSizes';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiConfig from '../API/Apiconfig';

// ── Labeled input ─────────────────────────────────────────────────────────────
const Field = ({label, icon, required, children}) => (
  <View style={styles.fieldWrap}>
    <View style={styles.fieldLabel}>
      <Icon name={icon} size={15} color="#2563EB" />
      <Text style={styles.labelText}>
        {label}
        {required && <Text style={{color: '#EF4444'}}> *</Text>}
      </Text>
    </View>
    {children}
  </View>
);

const ProfileEdit = ({route}) => {
  const navigation = useNavigation();

  // ── Pre-fill from params passed by Profile screen ─────────────────────────
  const userData = route?.params?.userData || {};

  const [avatarUri, setAvatarUri] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [saving, setSaving] = useState(false);

  // ── Form fields matching API payload ─────────────────────────────────────
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [bio, setBio] = useState('');
  const [currentCompany, setCurrentCompany] = useState('');
  const [currentDesignation, setCurrentDesignation] = useState('');
  const [currentLocation, setCurrentLocation] = useState('');
  const [totalExperienceYears, setTotalExperienceYears] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');

  // ── Skills as array, add/remove ───────────────────────────────────────────
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState('');

  // ── Pre-fill when screen opens ────────────────────────────────────────────
  useEffect(() => {
    if (userData) {
      setFullName(userData.fullName || '');
      setEmail(userData.email || '');
      setBio(userData.bio || '');
      setCurrentCompany(userData.currentCompany || '');
      setCurrentDesignation(userData.currentDesignation || '');
      setCurrentLocation(userData.currentLocation || '');
      setTotalExperienceYears(
        userData.totalExperienceYears != null
          ? String(userData.totalExperienceYears)
          : '',
      );
      setLinkedinUrl(userData.linkedinUrl || '');
      setGithubUrl(userData.githubUrl || '');
      setPortfolioUrl(userData.portfolioUrl || '');
      setSkills(Array.isArray(userData.skills) ? userData.skills : []);
      setAvatarUri(userData.avatar || userData.profilePicture || '');
    }
  }, []);

  // ── Back handler ──────────────────────────────────────────────────────────
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        navigation.goBack();
        return true;
      },
    );
    return () => backHandler.remove();
  }, []);

  // ── Camera permission ─────────────────────────────────────────────────────
  const requestCameraPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
  };

  const openCamera = async () => {
    const permission = await requestCameraPermission();
    if (!permission) return;
    launchCamera({mediaType: 'photo', quality: 0.7}, response => {
      if (response.didCancel) return;
      if (response.assets?.length > 0) {
        const asset = response.assets[0];
        setAvatarUri(asset.uri);
        setImageFile({
          uri: asset.uri,
          name: asset.fileName || 'photo.jpg',
          type: asset.type || 'image/jpeg',
        });
        setModalVisible(false);
      }
    });
  };

  const openGallery = () => {
    launchImageLibrary({mediaType: 'photo', quality: 0.7}, response => {
      if (response.didCancel) return;
      if (response.assets?.length > 0) {
        const asset = response.assets[0];
        setAvatarUri(asset.uri);
        setImageFile({
          uri: asset.uri,
          name: asset.fileName || 'photo.jpg',
          type: asset.type || 'image/jpeg',
        });
        setModalVisible(false);
      }
    });
  };

  // ── Skill helpers ─────────────────────────────────────────────────────────
  const addSkill = () => {
    const trimmed = skillInput.trim();
    if (!trimmed) return;
    if (skills.includes(trimmed)) {
      setSkillInput('');
      return;
    }
    setSkills(prev => [...prev, trimmed]);
    setSkillInput('');
  };

  const removeSkill = skill => setSkills(prev => prev.filter(s => s !== skill));

  // ── Save / API call ───────────────────────────────────────────────────────
  const handleSave = async () => {
    if (!fullName.trim()) {
      Alert.alert('Validation', 'Full name is required.');
      return;
    }
    try {
      setSaving(true);
      const token = await AsyncStorage.getItem('userToken');

      const payload = {
        fullName: fullName.trim(),
        email: email.trim(),
        bio: bio.trim(),
        currentCompany: currentCompany.trim(),
        currentDesignation: currentDesignation.trim(),
        currentLocation: currentLocation.trim(),
        totalExperienceYears: totalExperienceYears
          ? parseInt(totalExperienceYears)
          : 0,
        linkedinUrl: linkedinUrl.trim(),
        githubUrl: githubUrl.trim(),
        portfolioUrl: portfolioUrl.trim(),
        skills,
      };

      const res = await fetch(`${apiConfig.BASE_URL}user/complete-profile`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      console.log('profile update response:', data);

      if (data?.success) {
        // Store updated name for use in HomeScreen greeting
        if (data.data?.fullName) {
          await AsyncStorage.setItem('userName', data.data.fullName);
        }
        Alert.alert('Success', 'Profile updated successfully!', [
          {text: 'OK', onPress: () => navigation.goBack()},
        ]);
      } else {
        Alert.alert('Error', data?.message || 'Failed to update profile.');
      }
    } catch (e) {
      console.log('save error:', e);
      Alert.alert('Error', 'Network error. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  // ── Avatar initials fallback ──────────────────────────────────────────────
  const initials = fullName
    ? fullName
        .split(' ')
        .map(w => w[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : 'U';

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />

      {/* Header */}
      <LinearGradient
        colors={['#0F172A', '#2563EB', '#F97316']}
        style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <View style={{width: 40}} />
      </LinearGradient>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{flex: 1}}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{padding: 16, paddingBottom: 120}}>
          {/* ── Avatar ──────────────────────────────────────────────────── */}
          <View style={styles.avatarSection}>
            {avatarUri ? (
              <Image source={{uri: avatarUri}} style={styles.avatar} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarInitials}>{initials}</Text>
              </View>
            )}
            <TouchableOpacity
              style={styles.changePhotoBtn}
              onPress={() => setModalVisible(true)}>
              <Icon name="camera-outline" size={15} color="#2563EB" />
              <Text style={styles.changePhotoText}>Change Photo</Text>
            </TouchableOpacity>
          </View>

          {/* ── Basic Info ───────────────────────────────────────────────── */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Icon name="person-outline" size={18} color="#2563EB" />
              <Text style={styles.sectionTitle}>Basic Information</Text>
            </View>

            <Field label="Full Name" icon="person-outline" required>
              <TextInput
                placeholder="e.g. Arjun Lattupalli"
                placeholderTextColor="#94A3B8"
                value={fullName}
                onChangeText={setFullName}
                style={styles.input}
              />
            </Field>

            <Field label="Email" icon="mail-outline">
              <TextInput
                placeholder="e.g. arjun@gmail.com"
                placeholderTextColor="#94A3B8"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />
            </Field>

            <Field label="Bio" icon="document-text-outline">
              <TextInput
                placeholder="Tell us about yourself..."
                placeholderTextColor="#94A3B8"
                value={bio}
                onChangeText={setBio}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
                style={[styles.input, {height: 80, paddingTop: 12}]}
              />
            </Field>
          </View>

          {/* ── Work Info ────────────────────────────────────────────────── */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Icon name="briefcase-outline" size={18} color="#F97316" />
              <Text style={styles.sectionTitle}>Work Information</Text>
            </View>

            <Field label="Current Company" icon="business-outline">
              <TextInput
                placeholder="e.g. Google"
                placeholderTextColor="#94A3B8"
                value={currentCompany}
                onChangeText={setCurrentCompany}
                style={styles.input}
              />
            </Field>

            <Field label="Current Designation" icon="ribbon-outline">
              <TextInput
                placeholder="e.g. Senior Developer"
                placeholderTextColor="#94A3B8"
                value={currentDesignation}
                onChangeText={setCurrentDesignation}
                style={styles.input}
              />
            </Field>

            <Field label="Current Location" icon="location-outline">
              <TextInput
                placeholder="e.g. Hyderabad, India"
                placeholderTextColor="#94A3B8"
                value={currentLocation}
                onChangeText={setCurrentLocation}
                style={styles.input}
              />
            </Field>

            <Field label="Total Experience (years)" icon="time-outline">
              <TextInput
                placeholder="e.g. 3"
                placeholderTextColor="#94A3B8"
                value={totalExperienceYears}
                onChangeText={setTotalExperienceYears}
                keyboardType="number-pad"
                style={styles.input}
              />
            </Field>
          </View>

          {/* ── Skills ───────────────────────────────────────────────────── */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Icon name="construct-outline" size={18} color="#10B981" />
              <Text style={styles.sectionTitle}>Skills</Text>
            </View>

            {/* Add skill input */}
            <View style={styles.skillInputRow}>
              <TextInput
                placeholder="Add a skill (e.g. React Native)"
                placeholderTextColor="#94A3B8"
                value={skillInput}
                onChangeText={setSkillInput}
                style={[styles.input, {flex: 1, marginBottom: 0}]}
                onSubmitEditing={addSkill}
                returnKeyType="done"
              />
              <TouchableOpacity style={styles.addSkillBtn} onPress={addSkill}>
                <Icon name="add" size={22} color="#fff" />
              </TouchableOpacity>
            </View>

            {/* Skills chips */}
            {skills.length > 0 && (
              <View style={styles.skillsWrap}>
                {skills.map((skill, i) => (
                  <View key={i} style={styles.skillChip}>
                    <Text style={styles.skillText}>{skill}</Text>
                    <TouchableOpacity
                      onPress={() => removeSkill(skill)}
                      hitSlop={{top: 6, bottom: 6, left: 6, right: 6}}>
                      <Icon name="close" size={13} color="#2563EB" />
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}
          </View>

          {/* ── Links ────────────────────────────────────────────────────── */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Icon name="link-outline" size={18} color="#8B5CF6" />
              <Text style={styles.sectionTitle}>Links</Text>
            </View>

            <Field label="LinkedIn" icon="logo-linkedin">
              <View style={styles.linkInputRow}>
                <MaterialIcon
                  name="linkedin"
                  size={18}
                  color="#0A66C2"
                  style={styles.linkIcon}
                />
                <TextInput
                  placeholder="https://linkedin.com/in/username"
                  placeholderTextColor="#94A3B8"
                  value={linkedinUrl}
                  onChangeText={setLinkedinUrl}
                  autoCapitalize="none"
                  style={[styles.input, {flex: 1, marginBottom: 0}]}
                />
              </View>
            </Field>

            <Field label="GitHub" icon="logo-github">
              <View style={styles.linkInputRow}>
                <MaterialIcon
                  name="github"
                  size={18}
                  color="#24292E"
                  style={styles.linkIcon}
                />
                <TextInput
                  placeholder="https://github.com/username"
                  placeholderTextColor="#94A3B8"
                  value={githubUrl}
                  onChangeText={setGithubUrl}
                  autoCapitalize="none"
                  style={[styles.input, {flex: 1, marginBottom: 0}]}
                />
              </View>
            </Field>

            <Field label="Portfolio" icon="globe-outline">
              <View style={styles.linkInputRow}>
                <Icon
                  name="globe-outline"
                  size={18}
                  color="#F97316"
                  style={styles.linkIcon}
                />
                <TextInput
                  placeholder="https://yourportfolio.com"
                  placeholderTextColor="#94A3B8"
                  value={portfolioUrl}
                  onChangeText={setPortfolioUrl}
                  autoCapitalize="none"
                  style={[styles.input, {flex: 1, marginBottom: 0}]}
                />
              </View>
            </Field>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* ── Save button (fixed bottom) ──────────────────────────────────── */}
      <View style={styles.saveBtnWrap}>
        <TouchableOpacity
          style={[styles.saveBtn, saving && {opacity: 0.7}]}
          disabled={saving}
          onPress={handleSave}>
          {saving ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Icon name="checkmark-circle-outline" size={20} color="#fff" />
              <Text style={styles.saveText}>Save Profile</Text>
            </>
          )}
        </TouchableOpacity>
      </View>

      {/* ── Image picker modal ──────────────────────────────────────────── */}
      <Modal visible={modalVisible} transparent animationType="slide">
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setModalVisible(false)}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Choose Photo</Text>

            <TouchableOpacity style={styles.modalBtn} onPress={openCamera}>
              <View style={styles.modalIconBox}>
                <Icon name="camera-outline" size={22} color="#2563EB" />
              </View>
              <Text style={styles.modalText}>Take Photo</Text>
              <Icon name="chevron-forward" size={18} color="#94A3B8" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.modalBtn} onPress={openGallery}>
              <View style={styles.modalIconBox}>
                <Icon name="images-outline" size={22} color="#F97316" />
              </View>
              <Text style={styles.modalText}>Choose from Gallery</Text>
              <Icon name="chevron-forward" size={18} color="#94A3B8" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.modalCancel}
              onPress={() => setModalVisible(false)}>
              <Text style={styles.modalCancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default ProfileEdit;

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#F8FAFC'},

  // ── Header ────────────────────────────────────────────────────────────────
  header: {
    paddingTop: 48,
    paddingBottom: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {color: '#fff', fontSize: 20, fontWeight: '700'},

  // ── Avatar ────────────────────────────────────────────────────────────────
  avatarSection: {
    alignItems: 'center',
    marginVertical: 20,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    borderColor: '#2563EB',
  },
  avatarPlaceholder: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#93C5FD',
  },
  avatarInitials: {fontSize: 36, fontWeight: '800', color: '#fff'},
  changePhotoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    gap: 5,
  },
  changePhotoText: {color: '#2563EB', fontWeight: '600', fontSize: 13},

  // ── Section ───────────────────────────────────────────────────────────────
  section: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 14,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  sectionTitle: {fontSize: 15, fontWeight: '700', color: '#0F172A'},

  // ── Field ─────────────────────────────────────────────────────────────────
  fieldWrap: {marginBottom: 14},
  fieldLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 6,
  },
  labelText: {fontSize: 13, fontWeight: '600', color: '#374151'},
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    height: 48,
    paddingHorizontal: 14,
    color: '#0F172A',
    fontSize: 14,
    marginBottom: 0,
  },

  // ── Skills ────────────────────────────────────────────────────────────────
  skillInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  addSkillBtn: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  skillsWrap: {flexDirection: 'row', flexWrap: 'wrap', gap: 8},
  skillChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  skillText: {fontSize: 12, fontWeight: '600', color: '#2563EB'},

  // ── Links ─────────────────────────────────────────────────────────────────
  linkInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    height: 48,
    paddingHorizontal: 12,
    gap: 8,
  },
  linkIcon: {marginRight: 4},

  // ── Save button ───────────────────────────────────────────────────────────
  saveBtnWrap: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: Platform.OS === 'ios' ? 28 : 12,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  saveBtn: {
    backgroundColor: '#F97316',
    paddingVertical: 14,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  saveText: {color: '#fff', fontWeight: '700', fontSize: 16},

  // ── Modal ─────────────────────────────────────────────────────────────────
  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  modalCard: {
    backgroundColor: '#fff',
    padding: 20,
    paddingBottom: Platform.OS === 'ios' ? 36 : 20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 16,
    textAlign: 'center',
  },
  modalBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    gap: 12,
  },
  modalIconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalText: {flex: 1, fontSize: 15, color: '#0F172A', fontWeight: '500'},
  modalCancel: {marginTop: 14, alignItems: 'center'},
  modalCancelText: {color: '#EF4444', fontWeight: '700', fontSize: 15},
});
