import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiConfig from '../API/Apiconfig';

// ── Icon + color map keyed to API name values ─────────────────────────────────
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
  'UI / UX DESIGN': {
    icon: 'color-palette-outline',
    color: '#EC4899',
    bg: '#FDF2F8',
  },
  DATA_SCIENCE: {icon: 'analytics-outline', color: '#10B981', bg: '#ECFDF5'},
  'DATA SCIENCE': {icon: 'analytics-outline', color: '#10B981', bg: '#ECFDF5'},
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
  'NODE JS': {icon: 'server-outline', color: '#16A34A', bg: '#F0FDF4'},
  'PHP DEVELOPER': {icon: 'code-outline', color: '#7C3AED', bg: '#F5F3FF'},
  QA_TESTING: {icon: 'bug-outline', color: '#EF4444', bg: '#FEF2F2'},
  'QA TESTING': {icon: 'bug-outline', color: '#EF4444', bg: '#FEF2F2'},
  'C/C++': {icon: 'terminal-outline', color: '#64748B', bg: '#F1F5F9'},
};

const getCategoryStyle = name => {
  if (!name) return CATEGORY_STYLE_MAP.default;
  const key = name.toUpperCase().trim().replace(/_/g, ' ');
  if (CATEGORY_STYLE_MAP[key]) return CATEGORY_STYLE_MAP[key];
  // partial match fallback
  const found = Object.entries(CATEGORY_STYLE_MAP).find(
    ([k]) => k !== 'default' && (key.includes(k) || k.includes(key)),
  );
  return found ? found[1] : CATEGORY_STYLE_MAP.default;
};

// Converts "DATA_SCIENCE" → "Data Science", "C/C++" → "C/C++"
const formatName = name =>
  (name || '')
    .replace(/_/g, ' ')
    .toLowerCase()
    .replace(/\b\w/g, c => c.toUpperCase());

// ── Screen ────────────────────────────────────────────────────────────────────
const Categories = ({navigation}) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError(null);
      const token = await AsyncStorage.getItem('userToken');
      const res = await fetch(`${apiConfig.BASE_URL}category`, {
        headers: {
          accept: 'application/json',
          ...(token ? {Authorization: `Bearer ${token}`} : {}),
        },
      });
      const data = await res.json();
      if (data?.success && Array.isArray(data.data)) {
        // only show active categories
        setCategories(data.data.filter(c => c.isActive !== false));
      } else {
        setError(data?.message || 'Failed to load categories');
      }
    } catch (e) {
      console.log('Categories fetch error:', e);
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderItem = ({item}) => {
    const style = getCategoryStyle(item.name);
    return (
      <TouchableOpacity
        style={[styles.card, {backgroundColor: style.bg}]}
        activeOpacity={0.75}
        onPress={() =>
          navigation.navigate('CategoryDetails', {
            categoryId: item._id,
            categoryName: formatName(item.name),
            categoryStyle: style,
          })
        }>
        <View style={[styles.iconWrap, {backgroundColor: style.color}]}>
          <Icon name={style.icon} size={26} color="#fff" />
        </View>
        <Text style={styles.title}>{formatName(item.name)}</Text>
      </TouchableOpacity>
    );
  };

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
        style={styles.header}>
        <Text style={styles.headerTitle}>Explore Categories</Text>
        <Text style={styles.subtitle}>Choose your career path</Text>
      </LinearGradient>

      {/* Body */}
      {loading ? (
        <View style={styles.centerBox}>
          <ActivityIndicator size="large" color="#2563EB" />
          <Text style={styles.loadingText}>Loading categories...</Text>
        </View>
      ) : error ? (
        <View style={styles.centerBox}>
          <Icon name="cloud-offline-outline" size={48} color="#CBD5E1" />
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryBtn} onPress={fetchCategories}>
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : categories.length === 0 ? (
        <View style={styles.centerBox}>
          <Icon name="folder-open-outline" size={48} color="#CBD5E1" />
          <Text style={styles.errorText}>No categories available</Text>
        </View>
      ) : (
        <FlatList
          data={categories}
          numColumns={2}
          keyExtractor={item => item._id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
};

export default Categories;

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#F8FAFC'},
  header: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    paddingTop: 32,
  },
  headerTitle: {fontSize: 22, fontWeight: '700', color: '#FFF'},
  subtitle: {fontSize: 14, color: '#E2E8F0', marginTop: 4},
  list: {paddingHorizontal: 16, paddingTop: 8, paddingBottom: 24},
  card: {
    flex: 1,
    margin: 8,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  iconWrap: {
    width: 50,
    height: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
    color: '#0F172A',
  },
  centerBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 32,
  },
  loadingText: {fontSize: 14, color: '#64748B', marginTop: 8},
  errorText: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 8,
  },
  retryBtn: {
    marginTop: 8,
    backgroundColor: '#2563EB',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 10,
  },
  retryText: {color: '#fff', fontWeight: '700', fontSize: 14},
});
