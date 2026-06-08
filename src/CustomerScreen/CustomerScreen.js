import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  BackHandler,
  ActivityIndicator,
  Alert,
  Linking
} from 'react-native';
import React, {useEffect, useState} from 'react';
import {useNavigation} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {StatusBar} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import fonts from '../Themes/fonts';
import BackArrow from '../assets/Images/BackArrow.svg';
import {rHeight, rWidth} from '../Themes/pixalSizes';
import apiConfig from '../Screens/API/Apiconfig';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CustomerScreen = () => {
  const navigation = useNavigation();
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);


 const handleCall = (phoneNumber) => {
  if (!phoneNumber) return;
  const cleanedNumber = phoneNumber.replace(/[^0-9+]/g, '');
  Linking.openURL(`tel:${cleanedNumber}`)
    .catch(err => {
      console.log('Dialer error:', err);
      Alert.alert('Error', 'Unable to open dialer');
    });
};

  useEffect(() => {
    const backAction = () => {
      navigation.navigate('Home');
      return true;
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    return () => backHandler.remove();
  }, [navigation]);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      setLoading(true);

      const token = await AsyncStorage.getItem('authToken');
      const response = await fetch(
        `${apiConfig.BASE_URL}admin/technicians/my-customers/`,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const json = await response.json();
      if (json.success) {
        setCustomers(json?.data?.customers || []);
      } else {
        Alert.alert(json.message || 'Failed to fetch customers');
      }
    } catch (error) {
      Alert.alert('Alert!', 'Error fetching customers');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = dateString => {
    if (!dateString) return '—';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB');
  };

  const renderItem = ({item}) => {
    return (
      <View style={styles.card}>
        {/* Top Section */}
        <View style={styles.topRow}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {item.name ? item.name.charAt(0).toUpperCase() : '?'}
            </Text>
          </View>

          <View style={{flex: 1}}>
            <Text style={styles.customerName}>{item.name || 'N/A'}</Text>

            <Text style={styles.serviceType}>{item.customerType || '—'}</Text>
          </View>
        </View>
        {item.contactPerson && (
          <View style={styles.infoRow}>
            <Text style={styles.label}>Contact:</Text>
            <Text style={styles.value}>{item.contactPerson}</Text>
          </View>
        )}
       {item.phone && (
  <View style={styles.infoRow}>
    <Text style={styles.label}>Mobile:</Text>

    <TouchableOpacity onPress={() => handleCall(item.phone)}>
      <Text
        style={[
          styles.value,
          { color: '#007AFF'},
        ]}
      >
        {item.phone}
      </Text>
    </TouchableOpacity>
  </View>
)}

        {item.email && (
          <View style={styles.infoRow}>
            <Text style={styles.label}>Email:</Text>
            <Text style={styles.value}>{item.email}</Text>
          </View>
        )}
        {item.address && item.address.length > 0 && (
          <View style={styles.infoRow}>
            <Text style={styles.label}>Address:</Text>
            <Text style={[styles.value, {flex: 1}]} numberOfLines={2}>
              {item.address.join(', ')}
            </Text>
          </View>
        )}
        {item.routeId && (
          <View style={styles.infoRow}>
            <Text style={styles.label}>Route:</Text>
            <Text style={styles.value}>{item.routeId}</Text>
          </View>
        )}
        {item.totalJobs !== undefined && (
          <View style={styles.infoRow}>
            <Text style={styles.label}>Total Jobs:</Text>
            <Text style={styles.value}>{item.totalJobs}</Text>
          </View>
        )}
        {item.lastJobDate && (
          <View style={styles.infoRow}>
            <Text style={styles.label}>Last Job Date:</Text>
            <Text style={styles.value}>{formatDate(item.lastJobDate)}</Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={{backgroundColor: '#FFF', height: '100%'}}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFF"
        translucent={true}
      />

      <View style={styles.head}>
        <TouchableOpacity
          onPress={() => {
            navigation.goBack();
          }}>
          <BackArrow />
        </TouchableOpacity>
        <Text style={styles.terms}>Customers</Text>
      </View>
      <View
        style={{
          backgroundColor: '#F1F3F9',
          marginTop: rHeight(10),
          height: rHeight(10),
        }}
      />
      <View style={styles.container}>
        {loading ? (
          <ActivityIndicator size="large" color="#007AFF" />
        ) : (
          <FlatList
            data={customers}
            keyExtractor={item => item._id}
            renderItem={renderItem}
            contentContainerStyle={{paddingBottom: rHeight(20)}}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default CustomerScreen;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#FFF',
    marginBottom: rHeight(42),
  },

  header: {
    marginTop: rHeight(10),
    marginBottom: rHeight(15),
  },

  headerTitle: {
    fontSize: rHeight(24),
    fontFamily: fonts.Font_700,
    color: '#132235',
  },

  subTitle: {
    fontSize: rHeight(14),
    color: '#6B7280',
    marginTop: 4,
  },

  head: {
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  terms: {
    color: '#132235',
    fontSize: rHeight(22),
    fontFamily: fonts.Font_600,
    marginLeft: rWidth(12),
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E1E6EF',
  },

  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  avatar: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: '#2F6FED',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  avatarText: {
    color: '#fff',
    fontSize: 22,
    fontFamily: fonts.Font_700,
  },

  customerName: {
    fontSize: 16,
    fontFamily: fonts.Font_600,
    color: '#132235',
  },

  serviceType: {
    fontSize: 13,
    color: '#6B7280',
  },

  paymentBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },

  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontFamily: fonts.Font_600,
  },

  infoRow: {
    flexDirection: 'row',
    // justifyContent: 'space-between',
    alignItems: 'flex-start', // important

    marginBottom: 6,
  },

  label: {
    fontSize: rWidth(14),
    color: '#070707',
    width: 130,
    fontWeight: 'bold',
  },

  value: {
    fontSize: rWidth(14),
    fontFamily: fonts.Font_500,
    color: '#0A0D14',
  },
});
