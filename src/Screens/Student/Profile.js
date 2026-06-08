import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
  FlatList,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  ActivityIndicator,
  Linking,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import {useNavigation} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {rWidth} from '../../Themes/pixalSizes';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiConfig from '../API/Apiconfig';

const Profile = () => {
  const navigation = useNavigation();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const token = await AsyncStorage.getItem('userToken');
      const res = await fetch(`${apiConfig.BASE_URL}user/me`, {
        headers: {
          accept: '*/*',
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (data?.success) {
        setProfile(data.data);
      }
    } catch (e) {
      console.log('Profile fetch error:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert('Alert!', 'Are you sure you want to logout?', [
      {text: 'Cancel', style: 'cancel'},
      {
        text: 'Ok',
        onPress: async () => {
          await AsyncStorage.multiRemove([
            'userToken',
            'userRole',
            'userId',
            'userMobile',
            'userName',
          ]);
          navigation.reset({index: 0, routes: [{name: 'Splash'}]});
        },
      },
    ]);
  };

  const openLink = url => {
    if (!url) return;
    const full = url.startsWith('http') ? url : `https://${url}`;
    Linking.openURL(full).catch(() =>
      Alert.alert('Error', 'Could not open this link.'),
    );
  };

  const renderSkill = ({item}) => (
    <View style={styles.skillChip}>
      <Text style={styles.skillText}>{item}</Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.loaderText}>Loading profile...</Text>
      </View>
    );
  }

  // ── Derived values with safe fallbacks ────────────────────────────────────
  const name = profile?.fullName || 'User';
  const designation = profile?.currentDesignation || profile?.role || '—';
  const company = profile?.currentCompany || '';
  const location = profile?.currentLocation || '—';
  const experience = profile?.totalExperienceYears
    ? `${profile.totalExperienceYears} ${
        profile.totalExperienceYears === 1 ? 'Year' : 'Years'
      }`
    : null;
  const skills = Array.isArray(profile?.skills) ? profile.skills : [];
  const bio = profile?.bio || null;
  const email = profile?.email || null;
  const mobile = profile?.mobile || null;
  const linkedinUrl = profile?.linkedinUrl || null;
  const githubUrl = profile?.githubUrl || null;
  const portfolioUrl = profile?.portfolioUrl || null;
  const avatarUri = profile?.avatar || profile?.profilePicture || null;
  const initials = name
    .split(' ')
    .map(w => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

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
        <Text style={styles.headerTitle}>Profile</Text>
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{padding: 16}}>
        {/* ── PROFILE CARD ──────────────────────────────────────────────── */}
        <View style={styles.profileCard}>
          {/* Avatar or initials */}
          {avatarUri ? (
            <Image source={{uri: avatarUri}} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarInitials}>{initials}</Text>
            </View>
          )}

          <Text style={styles.name}>{name}</Text>

          {/* Designation + Company */}
          <Text style={styles.role}>
            {designation}
            {company ? `  ·  ${company}` : ''}
          </Text>

          {/* Location */}
          <View style={styles.locationRow}>
            <Icon name="location-outline" size={15} color="#64748B" />
            <Text style={styles.location}>{location}</Text>
          </View>

          {/* Bio */}
          {bio && <Text style={styles.bio}>{bio}</Text>}

          {/* Stats row */}
          <View style={styles.statsRow}>
            {experience && (
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>{experience}</Text>
                <Text style={styles.statLabel}>Experience</Text>
              </View>
            )}
            {skills.length > 0 && (
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>{skills.length}</Text>
                <Text style={styles.statLabel}>Skills</Text>
              </View>
            )}
          </View>

          {/* ── Link icons row ───────────────────────────────────────────── */}
          {(linkedinUrl || githubUrl || portfolioUrl) && (
            <View style={styles.linksRow}>
              {linkedinUrl && (
                <TouchableOpacity
                  style={[styles.linkBtn, {backgroundColor: '#0A66C2'}]}
                  onPress={() => openLink(linkedinUrl)}
                  activeOpacity={0.8}>
                  <MaterialIcon name="linkedin" size={20} color="#fff" />
                  <Text style={styles.linkBtnText}>LinkedIn</Text>
                </TouchableOpacity>
              )}
              {githubUrl && (
                <TouchableOpacity
                  style={[styles.linkBtn, {backgroundColor: '#24292E'}]}
                  onPress={() => openLink(githubUrl)}
                  activeOpacity={0.8}>
                  <MaterialIcon name="github" size={20} color="#fff" />
                  <Text style={styles.linkBtnText}>GitHub</Text>
                </TouchableOpacity>
              )}
              {portfolioUrl && (
                <TouchableOpacity
                  style={[styles.linkBtn, {backgroundColor: '#F97316'}]}
                  onPress={() => openLink(portfolioUrl)}
                  activeOpacity={0.8}>
                  <Icon name="globe-outline" size={18} color="#fff" />
                  <Text style={styles.linkBtnText}>Portfolio</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>

        {/* ── CONTACT ───────────────────────────────────────────────────── */}
        {(email || mobile) && (
          <View style={styles.card}>
            <View style={styles.sectionHeader}>
              <Icon name="person-outline" size={20} color="#2563EB" />
              <Text style={styles.sectionTitle}>Contact Info</Text>
            </View>
            {email && (
              <View style={styles.infoRow}>
                <View style={styles.infoIconBox}>
                  <Icon name="mail-outline" size={16} color="#2563EB" />
                </View>
                <Text style={styles.infoText}>{email}</Text>
              </View>
            )}
            {mobile && (
              <View style={styles.infoRow}>
                <View style={styles.infoIconBox}>
                  <Icon name="call-outline" size={16} color="#2563EB" />
                </View>
                <Text style={styles.infoText}>+91 {mobile}</Text>
              </View>
            )}
          </View>
        )}

        {/* ── SKILLS ────────────────────────────────────────────────────── */}
        {skills.length > 0 && (
          <View style={styles.card}>
            <View style={styles.sectionHeader}>
              <Icon name="construct-outline" size={20} color="#2563EB" />
              <Text style={styles.sectionTitle}>Skills</Text>
            </View>
            <View style={styles.skillsWrap}>
              {skills.map((skill, i) => (
                <View key={i} style={styles.skillChip}>
                  <Text style={styles.skillText}>{skill}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* ── ACTIONS ───────────────────────────────────────────────────── */}
        <View style={styles.card}>
          {[
            {
              icon: 'create-outline',
              label: 'Edit Profile',
              screen: 'ProfileEdit',
              params: {userData: profile},
            },
            {
              icon: 'notifications-outline',
              label: 'Notifications',
              screen: 'StudentNotifications',
            },
            {
              icon: 'help-circle-outline',
              label: 'Help & Support',
              screen: 'Help',
            },
            {
              icon: 'information-circle-outline',
              label: 'About Us',
              screen: 'AboutUs',
            },
            {
              icon: 'shield-checkmark-outline',
              label: 'Privacy Policy',
              screen: 'PrivacyPolicy',
            },
            {
              icon: 'document-text-outline',
              label: 'Terms & Conditions',
              screen: 'Terms',
            },
          ].map((item, idx) => (
            <TouchableOpacity
              key={idx}
              style={[styles.menuItem, idx === 5 && {borderBottomWidth: 0}]}
              onPress={() =>
                navigation.navigate(item.screen, item.params || {})
              }>
              <View style={styles.menuIconBox}>
                <Icon name={item.icon} size={18} color="#2563EB" />
              </View>
              <Text style={styles.menuText}>{item.label}</Text>
              <Icon name="chevron-forward-outline" size={18} color="#94A3B8" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Icon name="log-out-outline" size={20} color="#fff" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <View style={{height: 40}} />
      </ScrollView>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#F8FAFC'},
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    gap: 12,
  },
  loaderText: {color: '#64748B', fontSize: 14},
  header: {
    paddingTop: 48,
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    marginLeft: rWidth(16),
  },

  // ── Profile card ────────────────────────────────────────────────────────────
  profileCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  avatar: {width: 90, height: 90, borderRadius: 45, marginBottom: 12},
  avatarPlaceholder: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarInitials: {fontSize: 32, fontWeight: '800', color: '#fff'},
  name: {fontSize: 20, fontWeight: '700', color: '#0F172A'},
  role: {color: '#64748B', marginTop: 4, textAlign: 'center', fontSize: 13},
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  location: {marginLeft: 4, color: '#64748B', fontSize: 13},
  bio: {
    marginTop: 10,
    fontSize: 13,
    color: '#475569',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 8,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 32,
    width: '100%',
    marginTop: 18,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  statBox: {alignItems: 'center'},
  statNumber: {fontSize: 18, fontWeight: '700', color: '#2563EB'},
  statLabel: {fontSize: 12, color: '#64748B', marginTop: 2},

  // ── Link buttons ─────────────────────────────────────────────────────────────
  linksRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    width: '100%',
  },
  linkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  linkBtnText: {color: '#fff', fontSize: 12, fontWeight: '700'},

  // ── Contact / info rows ───────────────────────────────────────────────────────
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontWeight: '700',
    marginLeft: 6,
    color: '#0F172A',
    fontSize: 15,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F8FAFC',
  },
  infoIconBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  infoText: {fontSize: 14, color: '#374151'},

  // ── Skills ────────────────────────────────────────────────────────────────────
  skillsWrap: {flexDirection: 'row', flexWrap: 'wrap', gap: 8},
  skillChip: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  skillText: {fontSize: 12, fontWeight: '600', color: '#2563EB'},

  // ── Menu ──────────────────────────────────────────────────────────────────────
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  menuIconBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  menuText: {flex: 1, fontSize: 14, fontWeight: '500', color: '#0F172A'},

  // ── Logout ────────────────────────────────────────────────────────────────────
  logoutBtn: {
    flexDirection: 'row',
    backgroundColor: '#EF4444',
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    gap: 8,
  },
  logoutText: {color: '#fff', fontWeight: '700', fontSize: 15},
});
