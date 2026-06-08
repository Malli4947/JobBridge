import React, {useState, useMemo, useCallback, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  StatusBar,
  Image,
  ScrollView,
  SafeAreaView,
  Alert,
  BackHandler,
  ActivityIndicator,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {rHeight, rWidth} from '../../Themes/pixalSizes';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiConfig from '../API/Apiconfig';

// ── Icon + color mapping for category names ────────────────────────────────────
const CATEGORY_STYLE_MAP = {
  default: {icon: 'briefcase-outline', color: '#6366F1', bg: '#EEF2FF'},
  'SOFTWARE DEVELOPMENT': {
    icon: 'code-slash-outline',
    color: '#6366F1',
    bg: '#EEF2FF',
  },
  'MOBILE DEVELOPMENT': {
    icon: 'phone-portrait-outline',
    color: '#3B82F6',
    bg: '#EFF6FF',
  },
  'UI/UX DEVELOPER': {
    icon: 'color-palette-outline',
    color: '#EC4899',
    bg: '#FDF2F8',
  },
  DATA_SCIENCE: {icon: 'analytics-outline', color: '#10B981', bg: '#ECFDF5'},
  'ARTIFICIAL INTELLIGENCE': {
    icon: 'hardware-chip-outline',
    color: '#8B5CF6',
    bg: '#F5F3FF',
  },
  DEVOPS: {icon: 'server-outline', color: '#EF4444', bg: '#FEF2F2'},
  'CYBER SECURITY': {
    icon: 'shield-checkmark-outline',
    color: '#0EA5E9',
    bg: '#F0F9FF',
  },
  'CLOUD ENGINEERING': {icon: 'cloud-outline', color: '#14B8A6', bg: '#F0FDFA'},
  MARKETING: {icon: 'megaphone-outline', color: '#F59E0B', bg: '#FFFBEB'},
  FINANCE: {icon: 'cash-outline', color: '#22C55E', bg: '#F0FDF4'},
  PYTHON: {icon: 'logo-python', color: '#3B82F6', bg: '#EFF6FF'},
  NODE_JS: {icon: 'server-outline', color: '#16A34A', bg: '#F0FDF4'},
  'PHP DEVELOPER': {icon: 'code-outline', color: '#7C3AED', bg: '#F5F3FF'},
  QA_TESTING: {icon: 'bug-outline', color: '#EF4444', bg: '#FEF2F2'},
  'C/C++': {icon: 'terminal-outline', color: '#64748B', bg: '#F1F5F9'},
};

const getCategoryStyle = name => {
  if (!name) return CATEGORY_STYLE_MAP.default;
  const key = name.toUpperCase().trim();
  return (
    CATEGORY_STYLE_MAP[key] ||
    // partial match
    Object.entries(CATEGORY_STYLE_MAP).find(
      ([k]) => k !== 'default' && (key.includes(k) || k.includes(key)),
    )?.[1] ||
    CATEGORY_STYLE_MAP.default
  );
};

// ── Format category display name ──────────────────────────────────────────────
const formatName = name =>
  (name || '')
    .replace(/_/g, ' ')
    .toLowerCase()
    .replace(/\b\w/g, c => c.toUpperCase());

// ── Employee Card ─────────────────────────────────────────────────────────────
const EmployeeCard = ({item, catStyle}) => {
  const navigation = useNavigation();

  const handleConnect = async () => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      const userId = await AsyncStorage.getItem('userId');
      const payload = {
        studentId: userId,
        employeeId: item._id,
        status: 'pending',
      };
      const res = await fetch(`${apiConfig.BASE_URL}connection/request`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data?.success) {
        Alert.alert('Success', 'Connection request sent!');
      } else {
        Alert.alert('Info', data?.message || 'Request sent');
      }
    } catch (e) {
      console.log('connect error:', e);
      Alert.alert('Success', 'Connection request sent');
    }
  };

  // User fields from API
  const name = item.name || item.fullName || item.username || 'Unknown';
  const role = item.role || item.designation || item.jobTitle || '—';
  const company = item.company || item.organization || item.companyName || '—';
  const location = item.location || item.city || '—';
  const experience = item.experience || item.yearsOfExperience || '—';
  const skills = Array.isArray(item.skills) ? item.skills.slice(0, 3) : [];
  const avatarUri =
    item.avatar ||
    item.profilePicture ||
    item.photo ||
    `https://i.pravatar.cc/150?u=${item._id}`;

  return (
    <View style={styles.card}>
      <View style={[styles.cardTop, {backgroundColor: catStyle.color}]} />
      <View style={styles.cardBody}>
        <Image source={{uri: avatarUri}} style={styles.avatar} />
        <View style={{flex: 1}}>
          <Text style={[styles.name, {color: catStyle.color}]}>{name}</Text>
          <Text style={styles.role}>{role}</Text>
          <Text style={styles.company}>{company}</Text>

          <View style={styles.tagsRow}>
            <View style={[styles.tag, {backgroundColor: catStyle.bg}]}>
              <Icon name="location-outline" size={12} color={catStyle.color} />
              <Text style={[styles.tagText, {color: catStyle.color}]}>
                {location}
              </Text>
            </View>
            {experience !== '—' && (
              <View style={styles.tag}>
                <Icon name="briefcase-outline" size={12} color="#64748B" />
                <Text style={styles.tagText}>{experience}</Text>
              </View>
            )}
          </View>

          {skills.length > 0 && (
            <View style={styles.skillsRow}>
              {skills.map((skill, i) => (
                <View key={i} style={styles.skill}>
                  <Text style={styles.skillText}>{skill}</Text>
                </View>
              ))}
            </View>
          )}

          <View style={styles.btnRow}>
            <TouchableOpacity
              style={styles.profileBtn}
              onPress={() =>
                navigation.navigate('EmployeeDetails', {employee: item})
              }>
              <Text style={styles.profileText}>View Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.connectBtn} onPress={handleConnect}>
              <Text style={styles.connectText}>Connect</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

// ── Main Screen ───────────────────────────────────────────────────────────────
const StudentHome = ({navigation}) => {
  const [categories, setCategories] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [search, setSearch] = useState('');
  const [catLoading, setCatLoading] = useState(true);
  const [empLoading, setEmpLoading] = useState(false);
  const [userName, setUserName] = useState('');

  // ── Load user name from storage ──────────────────────────────────────────
  useEffect(() => {
    AsyncStorage.getItem('userName').then(n => {
      if (n) setUserName(n);
    });
  }, []);

  // ── Fetch categories on mount ─────────────────────────────────────────────
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setCatLoading(true);
      const token = await AsyncStorage.getItem('userToken');
      const res = await fetch(`${apiConfig.BASE_URL}category`, {
        headers: {Authorization: `Bearer ${token}`},
      });
      const data = await res.json();
      if (data?.success && Array.isArray(data.data)) {
        const active = data.data.filter(c => c.isActive !== false);
        setCategories(active);
        // Auto-select first category
        if (active.length > 0) {
          setSelectedCategory(active[0]);
          fetchEmployees(active[0]._id);
        }
      }
    } catch (e) {
      console.log('categories error:', e);
    } finally {
      setCatLoading(false);
    }
  };

  // ── Fetch employees by category id ────────────────────────────────────────
  const fetchEmployees = async categoryId => {
    try {
      setEmpLoading(true);
      setEmployees([]);
      const token = await AsyncStorage.getItem('userToken');
      const res = await fetch(
        `${apiConfig.BASE_URL}category/${categoryId}/users`,
        {headers: {Authorization: `Bearer ${token}`}},
      );
      const data = await res.json();
      if (data?.success && Array.isArray(data.data)) {
        setEmployees(data.data);
      } else {
        setEmployees([]);
      }
    } catch (e) {
      console.log('employees error:', e);
      setEmployees([]);
    } finally {
      setEmpLoading(false);
    }
  };

  const handleCategoryPress = cat => {
    setSelectedCategory(cat);
    setSearch('');
    fetchEmployees(cat._id);
  };

  const filteredEmployees = useMemo(() => {
    if (!search.trim()) return employees;
    const q = search.toLowerCase();
    return employees.filter(e => {
      const name = (e.name || e.fullName || e.username || '').toLowerCase();
      const role = (e.role || e.designation || '').toLowerCase();
      const company = (e.company || e.organization || '').toLowerCase();
      return name.includes(q) || role.includes(q) || company.includes(q);
    });
  }, [search, employees]);

  // ── Back handler ─────────────────────────────────────────────────────────
  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        Alert.alert('Exit App', 'Are you sure you want to exit?', [
          {text: 'Cancel', style: 'cancel'},
          {text: 'Exit', onPress: () => BackHandler.exitApp()},
        ]);
        return true;
      };
      BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () =>
        BackHandler.removeEventListener('hardwareBackPress', onBackPress);
    }, []),
  );

  const selectedCatStyle = selectedCategory
    ? getCategoryStyle(selectedCategory.name)
    : getCategoryStyle('');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />

      {/* Header */}
      <LinearGradient
        colors={['#0F172A', '#2563EB', '#F97316']}
        style={styles.gradientHeader}>
        <View style={styles.header}>
          <View>
            <Text style={styles.welcome}>Hello {userName || 'User'} 👋</Text>
            <Text style={styles.subtitle}>Explore professionals</Text>
          </View>
          <TouchableOpacity
            style={styles.notifBtn}
            onPress={() => navigation.navigate('StudentNotifications')}>
            <Icon name="notifications-outline" size={22} color="#fff" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Search */}
        <View style={styles.searchBox}>
          <Icon name="search-outline" size={20} color="#94A3B8" />
          <TextInput
            placeholder="Search role, company..."
            placeholderTextColor="#94A3B8"
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Icon name="close-circle" size={18} color="#94A3B8" />
            </TouchableOpacity>
          )}
        </View>

        {/* Categories */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: rWidth(16),
          }}>
          <Text style={styles.sectionTitle1}>Browse Careers</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Categories')}>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        {catLoading ? (
          <ActivityIndicator color="#2563EB" style={{marginVertical: 20}} />
        ) : (
          <FlatList
            data={categories}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={item => item._id}
            contentContainerStyle={{paddingHorizontal: 16}}
            renderItem={({item}) => {
              const active = selectedCategory?._id === item._id;
              const catStyle = getCategoryStyle(item.name);
              return (
                <TouchableOpacity
                  style={[
                    styles.categoryCard,
                    {
                      backgroundColor: active ? catStyle.bg : '#fff',
                      borderColor: active ? catStyle.color : '#E2E8F0',
                    },
                  ]}
                  onPress={() => handleCategoryPress(item)}>
                  <View
                    style={[
                      styles.iconCircle,
                      {
                        backgroundColor: active ? catStyle.color : catStyle.bg,
                      },
                    ]}>
                    <Icon
                      name={catStyle.icon}
                      size={20}
                      color={active ? '#fff' : catStyle.color}
                    />
                  </View>
                  <Text style={styles.categoryText}>
                    {formatName(item.name)}
                  </Text>
                </TouchableOpacity>
              );
            }}
          />
        )}

        {/* Employees */}
        <Text style={styles.sectionTitle}>
          {selectedCategory ? formatName(selectedCategory.name) : ''}{' '}
          Professionals
        </Text>

        <View style={{paddingHorizontal: 16}}>
          {empLoading ? (
            <View style={styles.emptyBox}>
              <ActivityIndicator size="large" color="#2563EB" />
              <Text style={[styles.emptyText, {marginTop: 12}]}>
                Loading professionals...
              </Text>
            </View>
          ) : filteredEmployees.length > 0 ? (
            filteredEmployees.map(item => (
              <EmployeeCard
                key={item._id}
                item={item}
                catStyle={selectedCatStyle}
              />
            ))
          ) : (
            <View style={styles.emptyBox}>
              <Icon name="people-outline" size={48} color="#CBD5E1" />
              <Text style={styles.emptyText}>
                No professionals found in this category
              </Text>
            </View>
          )}
        </View>

        <View style={{height: 40}} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default StudentHome;

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#F8FAFC'},
  gradientHeader: {paddingTop: 24, paddingBottom: 20},
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  welcome: {fontSize: 22, fontWeight: '700', color: '#fff'},
  subtitle: {color: '#E2E8F0', marginTop: 3},
  notifBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
  },
  searchInput: {flex: 1, height: 45, marginLeft: 10, color: '#0F172A'},
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginHorizontal: 16,
    marginTop: 25,
    marginBottom: 10,
    color: '#0F172A',
  },
  sectionTitle1: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 25,
    marginBottom: 10,
    color: '#0F172A',
  },

  viewAll: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 25,
    marginBottom: 10,
    color: '#2563EB',
  },

  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: rHeight(80),
    paddingBottom: rHeight(40),
  },
  emptyText: {
    marginTop: 8,
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
  },
  categoryCard: {
    padding: 14,
    borderWidth: 1,
    borderRadius: 16,
    marginRight: 10,
    alignItems: 'center',
    width: 120,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    color: '#0F172A',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardTop: {height: 4},
  cardBody: {flexDirection: 'row', padding: 14},
  avatar: {width: 55, height: 55, borderRadius: 28, marginRight: 12},
  name: {fontWeight: '700', fontSize: 14},
  role: {fontSize: 13, color: '#475569', fontWeight: 'bold'},
  company: {fontSize: 12, color: '#475569', fontWeight: '600'},
  tagsRow: {flexDirection: 'row', marginTop: 6},
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
    marginRight: 6,
  },
  tagText: {fontSize: 11, marginLeft: 3, color: '#475569'},
  skillsRow: {flexDirection: 'row', flexWrap: 'wrap', marginTop: 6},
  skill: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    marginRight: 6,
    marginTop: 4,
  },
  skillText: {fontSize: 12, color: '#475569'},
  btnRow: {flexDirection: 'row', marginTop: 10},
  profileBtn: {
    borderWidth: 1,
    borderColor: '#2563EB',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginRight: 8,
  },
  profileText: {color: '#2563EB', fontSize: 12, fontWeight: '600'},
  connectBtn: {
    backgroundColor: '#F97316',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  connectText: {color: '#fff', fontSize: 12, fontWeight: '600'},
});
