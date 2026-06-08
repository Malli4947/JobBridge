import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  StatusBar,
  ScrollView,
  FlatList,
  BackHandler,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import { rHeight, rWidth } from '../../Themes/pixalSizes';
import { SafeAreaView } from 'react-native-safe-area-context';

const Home = () => {
  const navigation = useNavigation();

   const doctors = [
    {id: '1', name: 'Anjali Sharma', age: 34, gender: 'Female', time: '10:00 AM', type: 'Clinic',reason:'Routine checkup'},
    {id: '2', name: 'Ravi Patel', age: 45, gender: 'Male', time: '11:00 AM', type: 'Online',reason:'Follow-up consultation'},
    {id: '3', name: 'Priya Reddy', age: 29, gender: 'Female', time: '12:30 PM', type: 'Clinic',reason:'Follow-up on blood test results'},
    {id: '4', name: 'Kiran Kumar', age: 50, gender: 'Male', time: '01:30 PM', type: 'Online',reason:'checkup for diabetes management'},
    {id: '5', name: 'Sneha Verma', age: 41, gender: 'Female', time: '03:00 PM', type: 'Clinic',reason:'Follow-up on medication side effects'},
    {id: '6', name: 'Arun Mehta', age: 38, gender: 'Male', time: '04:00 PM', type: 'Clinic',reason:'consultation for hypertension management'},
    {id: '7', name: 'Divya Nair', age: 33, gender: 'Female', time: '05:00 PM', type: 'Online',reason:'Routine checkup'},
    {id: '8', name: 'Rahul Singh', age: 47, gender: 'Male', time: '06:30 PM', type: 'Clinic',reason:'Follow-up on blood test results'},
  ];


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
  
        return () => {
          BackHandler.removeEventListener('hardwareBackPress', onBackPress);
        };
      }, []),
    );
  

  const getInitials = (name = '') => {
  const words = name.trim().split(' ');

  if (words.length === 1) {
    return words[0][0]?.toUpperCase();
  }

  return (
    (words[0][0] || '') +
    (words[1][0] || '')
  ).toUpperCase();
};

  const renderItem = ({item}) => {
    const initials = item.name
      .split(' ')
      .map(n => n[0])
      .join('');

    return (
      <View style={styles.appointmentCard}>
        <View style={styles.cardHeader}>
          <View style={styles.initialCircle}>
  <Text style={styles.initialText}>
    {getInitials(item.name)}
  </Text>
</View>

          <View style={{flex: 1}}>
            <Text style={styles.patientName}>{item.name}</Text>
            <Text style={styles.patientInfo}>
              {item.age} yrs • {item.gender}
            </Text>
          </View>

          <View
            style={[
              styles.badge,
              item.type === 'Online'
                ? styles.onlineBadge
                : styles.clinicBadge,
            ]}>
            <Text
              style={[
                styles.badgeText,
                item.type === 'Online'
                  ? {color: '#2563EB'}
                  : {color: '#059669'},
              ]}>
              {item.type}
            </Text>
          </View>
        </View>

        <Text style={styles.timeText}>
          🕒 {item.time} • {item.reason}
        </Text>
 <View style={styles.divider} />
        <TouchableOpacity style={styles.startBtn} onPress={() => navigation.navigate('AppointmentScreen')}>
          <Text style={styles.startBtnText}>Start Consultation</Text>
        </TouchableOpacity>
      </View>
    );
  };



  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#FFF'}}>
      <StatusBar
                         barStyle="light-content"
                         backgroundColor="#0F4C64"
                         translucent={true}
                       />
      <LinearGradient
        colors={['#0F4C64', '#083344']}
        style={styles.header}>
        <View style={styles.headerRow}>
          <View style={styles.profileRow}>
            <Image
  source={require('../../assets/Images/Person.png')}
  style={styles.avatar}
/>
            <View>
              <Text style={styles.greeting}>Good morning</Text>
              <Text style={styles.name}>Kusuma</Text>
            </View>
          </View>

          <TouchableOpacity
  style={styles.bellContainer}
  onPress={() => navigation.navigate('DoctorNotifications')}>
  <Icon name="notifications-outline" size={24} color="#fff" />

  {/* <View style={styles.notificationDot} /> */}
</TouchableOpacity>
        </View>
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
<Icon name="people-outline" size={22} color="#fff" />
            <Text style={styles.statLabel}>Today's Patients</Text>
            </View>
            <Text style={styles.statNumber}>7</Text>
          </View>
          <View style={styles.statCard}>
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
<Icon name="calendar-outline" size={22} color="#fff" />
            <Text style={styles.statLabel}>Total Patients</Text>
            </View>
            <Text style={styles.statNumber}>11</Text>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.quickContainer}>
        <TouchableOpacity
          style={styles.quickCard}
          onPress={() => navigation.navigate('Appointments')}>
          <Icon name="calendar-outline" size={26} color="#083344" />
          <Text style={styles.quickText}>Schedule</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.quickCard}
          onPress={() => navigation.navigate('Patients')}>
          <Icon name="people-outline" size={26} color="#083344" />
          <Text style={styles.quickText}>Patients</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.quickCard}
          onPress={() => navigation.navigate('Profile')}>
          <Icon name="person-outline" size={26} color="#083344" />
          <Text style={styles.quickText}>Profile</Text>
        </TouchableOpacity>
      </View>
      <ScrollView>
        <View style={{flex: 1, paddingHorizontal: rWidth(16)}}>
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Today's Appointments</Text>
          <TouchableOpacity onPress={()=> navigation.navigate("Appointments")}>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={doctors}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />
      </View>
  
        <View style={{height: 100}} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;


const styles = StyleSheet.create({
  header: {
    paddingTop: rHeight(12),
    paddingBottom: rHeight(30),
    paddingHorizontal: rWidth(16),
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 55,
    height: 55,
    borderRadius: 28,
    marginRight: 12,
  },

  greeting: {
    color: '#cbd5e1',
  },

  name: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },

  bellContainer: {
    padding: 10,
  },

  notificationDot: {
    position: 'absolute',
    right: 8,
    top: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'red',
  },

  statsRow: {
    flexDirection: 'row',
    marginTop: rHeight(16),
    justifyContent: 'space-between',
  },

  statCard: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 16,
    borderRadius: 12,
    width: '48%',
    height:rHeight(100)
  },

  statLabel: {
    color:'#FFF',
    marginLeft:rWidth(6),
    fontWeight:'bold'
  },

  statNumber: {
    color: '#fff',
    fontSize: rWidth(28),
    fontWeight: 'bold',
    marginTop: rHeight(6),
    textAlign:'center'
  },

  quickContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#fff',
    marginHorizontal: rWidth(16),
    marginTop: -18,
    borderRadius: 12,
    paddingVertical: rHeight(12),
    borderWidth:1,
    borderColor:'#E5E7EB'
 
  },

  quickCard: {
    alignItems: 'center',
  },

  quickText: {
    marginTop: 8,
    fontWeight: '600',
    color: '#083344',
  },

  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems:'center',
    marginTop: rHeight(16),
    marginBottom: rHeight(12),
  },

  sectionTitle: {
    fontSize: rWidth(18),
    fontWeight: 'bold',
    color:'#070707'
  },

  viewAll: {
    color: 'blue',
    fontWeight: '600',
    fontSize:rWidth(14)
  },

  appointmentCard: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: rHeight(16),
    borderWidth:1,
    borderColor:'#E5E7EB'

  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  initialCircle: {
    backgroundColor: '#E5E7EB',
    width: 45,
    height: 45,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  initialText: {
  fontSize: 16,
  fontWeight: '700',
  color: '#083344',
},

  patientName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#070707',
  },

  patientInfo: {
    color: '#6B7280',
    marginTop: 2,
  },

  clinicBadge: {
    backgroundColor: '#D1FAE5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },

  clinicText: {
    color: '#059669',
    fontWeight: '600',
  },

  onlineBadge: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },

  onlineText: {
    color: '#2563EB',
    fontWeight: '600',
  },

  timeText: {
    marginTop: rHeight(12),
    color: '#6B7280',
    width: '100%',
    fontSize:rWidth(14)
  },

  startBtn: {
    backgroundColor: '#083344',
    marginTop: rHeight(12),
    paddingVertical: rHeight(12),
    borderRadius: 30,
    alignItems: 'center',
  },

  startBtnText: {
    color: '#fff',
    fontWeight: '600',
  },

  bottomTab: {
    position: 'absolute',
    bottom: 0,
    flexDirection: 'row',
    backgroundColor: '#fff',
    width: '100%',
    paddingVertical: 12,
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderColor: '#E5E7EB',
  },

  tabItem: {
    alignItems: 'center',
  },

  tabText: {
    fontSize: 12,
    color: '#9CA3AF',
  },

  activeTabText: {
    fontSize: 12,
    color: '#083344',
    fontWeight: '600',
  },
   divider: {
    marginTop: rHeight(12),
    height: 1,
    backgroundColor: '#E1E6EF',
    marginVertical: rHeight(8),
  },
});