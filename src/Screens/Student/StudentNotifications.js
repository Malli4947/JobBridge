import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList,
  TouchableOpacity, StatusBar, SafeAreaView, Alert,
} from 'react-native';
import LinearGradient from "react-native-linear-gradient";
import Icon from 'react-native-vector-icons/Ionicons';
import { rHeight } from '../../Themes/pixalSizes';

// ─────────────────────────────────────────────
// STATIC DATA
// ─────────────────────────────────────────────

const INITIAL_NOTIFICATIONS = [
  {
    id: '1', read: false, time: '2 min ago',
    type: 'new_job',
    icon: 'briefcase-outline', color: '#6366F1', bg: '#EEF2FF',
    title: 'New Job Added',
    message: 'React Native Developer role at Microsoft — Bangalore • 14 LPA',
  },
  {
    id: '2', read: false, time: '15 min ago',
    type: 'new_job',
    icon: 'briefcase-outline', color: '#6366F1', bg: '#EEF2FF',
    title: 'New Job Added',
    message: 'Frontend Developer role at Google — Hyderabad • 12 LPA',
  },
  {
    id: '3', read: false, time: '1 hr ago',
    type: 'referral',
    icon: 'people-outline', color: '#10B981', bg: '#ECFDF5',
    title: 'Referral Available',
    message: 'Someone from Amazon can refer you for Software Engineer — Chennai',
  },
  {
    id: '4', read: false, time: '2 hrs ago',
    type: 'profile',
    icon: 'eye-outline', color: '#F59E0B', bg: '#FFFBEB',
    title: 'Profile Viewed',
    message: 'A recruiter from Swiggy viewed your profile',
  },
  {
    id: '5', read: true, time: '3 hrs ago',
    type: 'new_job',
    icon: 'briefcase-outline', color: '#6366F1', bg: '#EEF2FF',
    title: 'New Job Added',
    message: 'Backend Developer role at Razorpay — Bangalore • 16 LPA',
  },
  {
    id: '6', read: true, time: '4 hrs ago',
    type: 'tip',
    icon: 'bulb-outline', color: '#8B5CF6', bg: '#F5F3FF',
    title: 'Profile Tip',
    message: 'Add your GitHub link to increase referral chances by 40%',
  },
  {
    id: '7', read: false, time: '5 hrs ago',
    type: 'new_job',
    icon: 'briefcase-outline', color: '#6366F1', bg: '#EEF2FF',
    title: 'New Job Added',
    message: 'ML Engineer role at NVIDIA — Bangalore • 22 LPA',
  },
  {
    id: '8', read: true, time: '6 hrs ago',
    type: 'referral',
    icon: 'people-outline', color: '#10B981', bg: '#ECFDF5',
    title: 'Referral Available',
    message: 'A Flipkart employee can refer you for Data Engineer — Bangalore',
  },
  {
    id: '9', read: false, time: '8 hrs ago',
    type: 'new_job',
    icon: 'briefcase-outline', color: '#6366F1', bg: '#EEF2FF',
    title: 'New Job Added',
    message: 'UI/UX Designer role at Adobe — Bangalore • 15 LPA',
  },
  {
    id: '10', read: true, time: '10 hrs ago',
    type: 'alert',
    icon: 'alert-circle-outline', color: '#EF4444', bg: '#FEF2F2',
    title: 'Application Deadline',
    message: 'Google Frontend Developer application closes in 24 hours!',
  },
  {
    id: '11', read: true, time: 'Yesterday',
    type: 'new_job',
    icon: 'briefcase-outline', color: '#6366F1', bg: '#EEF2FF',
    title: 'New Job Added',
    message: 'DevOps Engineer role at Infosys — Hyderabad • 13 LPA',
  },
  {
    id: '12', read: true, time: 'Yesterday',
    type: 'profile',
    icon: 'eye-outline', color: '#F59E0B', bg: '#FFFBEB',
    title: 'Profile Viewed',
    message: 'A hiring manager from PhonePe viewed your profile',
  },
  {
    id: '13', read: false, time: 'Yesterday',
    type: 'new_job',
    icon: 'briefcase-outline', color: '#6366F1', bg: '#EEF2FF',
    title: 'New Job Added',
    message: 'Product Designer role at Figma — Remote • 18 LPA',
  },
  {
    id: '14', read: true, time: 'Yesterday',
    type: 'referral',
    icon: 'people-outline', color: '#10B981', bg: '#ECFDF5',
    title: 'Referral Available',
    message: 'A Zerodha employee can refer you for Equity Researcher — Bangalore',
  },
  {
    id: '15', read: true, time: '2 days ago',
    type: 'tip',
    icon: 'bulb-outline', color: '#8B5CF6', bg: '#F5F3FF',
    title: 'Career Tip',
    message: 'Profiles with a photo get 3× more referral requests — add yours!',
  },
  {
    id: '16', read: true, time: '2 days ago',
    type: 'new_job',
    icon: 'briefcase-outline', color: '#6366F1', bg: '#EEF2FF',
    title: 'New Job Added',
    message: 'Android Developer role at CRED — Bangalore • 20 LPA',
  },
  {
    id: '17', read: true, time: '2 days ago',
    type: 'alert',
    icon: 'alert-circle-outline', color: '#EF4444', bg: '#FEF2F2',
    title: 'New Batch Alert',
    message: '12 new Data Science roles added today matching your profile',
  },
  {
    id: '18', read: true, time: '3 days ago',
    type: 'new_job',
    icon: 'briefcase-outline', color: '#6366F1', bg: '#EEF2FF',
    title: 'New Job Added',
    message: 'Cloud Engineer role at AWS — Chennai • 19 LPA',
  },
  {
    id: '19', read: true, time: '3 days ago',
    type: 'referral',
    icon: 'people-outline', color: '#10B981', bg: '#ECFDF5',
    title: 'Referral Available',
    message: 'A Goldman Sachs employee can refer you for Financial Analyst — Mumbai',
  },
  {
    id: '20', read: true, time: '4 days ago',
    type: 'tip',
    icon: 'bulb-outline', color: '#8B5CF6', bg: '#F5F3FF',
    title: 'Weekly Digest',
    message: '38 new jobs added this week across Software, Data & AI/ML categories',
  },
];

// ─────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────

const StudentNotifications = ({ navigation }) => {

  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [filter, setFilter] = useState('all');

  const unreadCount = notifications.filter(n => !n.read).length;

  const displayed = filter === 'unread'
    ? notifications.filter(n => !n.read)
    : notifications;

  const markAsRead = (id) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const deleteOne = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const deleteAll = () => {
    Alert.alert(
      'Delete All',
      'Are you sure you want to delete all notifications?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => setNotifications([]) },
      ]
    );
  };

  const renderItem = ({ item }) => (
    <View style={[styles.card, item.read && styles.cardRead]}>
      <View style={[styles.iconWrap, { backgroundColor: item.bg }]}>
        <Icon name={item.icon} size={22} color={item.color} />
      </View>

      <View style={styles.cardContent}>
        <View style={styles.cardTopRow}>
          <Text style={[styles.cardTitle, item.read && styles.cardTitleRead]}>
            {item.title}
          </Text>
          <Text style={styles.cardTime}>{item.time}</Text>
        </View>

        <Text style={[styles.cardMsg, item.read && styles.cardMsgRead]}>
          {item.message}
        </Text>

        <View style={styles.cardActions}>
          {!item.read && (
            <TouchableOpacity onPress={() => markAsRead(item.id)} style={styles.actionBtn}>
              <Icon name="checkmark-circle-outline" size={14} color="#2563EB" />
              <Text style={[styles.actionText, { color: '#2563EB' }]}>Mark read</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity onPress={() => deleteOne(item.id)} style={styles.actionBtn}>
            <Icon name="trash-outline" size={14} color="#EF4444" />
            <Text style={[styles.actionText, { color: '#EF4444' }]}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (

    <SafeAreaView style={styles.container}>

      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <LinearGradient
        colors={['#0F172A','#2563EB','#F97316']}
        style={styles.gradientHeader}
      >

        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation?.goBack()}
            style={styles.backBtn}
          >
            <Icon name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>

          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>Notifications</Text>

            {unreadCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{unreadCount}</Text>
              </View>
            )}
          </View>

          <TouchableOpacity onPress={deleteAll} style={styles.deleteAllBtn}>
            <Icon name="trash-outline" size={18} color="#fff" />
          </TouchableOpacity>
        </View>

      </LinearGradient>

      <View style={styles.toolbar}>

        <View style={styles.filterRow}>

          <TouchableOpacity
            onPress={() => setFilter('all')}
            style={[styles.filterTab, filter === 'all' && styles.filterTabActive]}
          >
            <Text style={[styles.filterText, filter === 'all' && styles.filterTextActive]}>
              All ({notifications.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setFilter('unread')}
            style={[styles.filterTab, filter === 'unread' && styles.filterTabActive]}
          >
            <Text style={[styles.filterText, filter === 'unread' && styles.filterTextActive]}>
              Unread ({unreadCount})
            </Text>
          </TouchableOpacity>

        </View>

        {unreadCount > 0 && (
          <TouchableOpacity onPress={markAllRead} style={styles.markAllBtn}>
            <Icon name="checkmark-done-outline" size={15} color="#2563EB" />
            <Text style={styles.markAllText}>Mark all read</Text>
          </TouchableOpacity>
        )}

      </View>

      <FlatList
        data={displayed}
        keyExtractor={i => i.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

    </SafeAreaView>

  );
};

export default StudentNotifications;

// ─────────────────────────────────────────────
// STYLES (UPDATED THEME)
// ─────────────────────────────────────────────

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#F8FAFC"
},

gradientHeader:{
paddingTop:50,
paddingBottom:12
},

header:{
flexDirection:"row",
alignItems:"center",
paddingHorizontal:16
},

backBtn:{
width:38,
height:38,
borderRadius:10,
backgroundColor:"rgba(255,255,255,0.2)",
alignItems:"center",
justifyContent:"center",
marginRight:12
},

headerCenter:{
flex:1,
flexDirection:"row",
alignItems:"center"
},

headerTitle:{
fontSize:18,
fontWeight:"700",
color:"#fff"
},

badge:{
backgroundColor:"#EF4444",
borderRadius:10,
minWidth:20,
height:20,
alignItems:"center",
justifyContent:"center",
marginLeft:8
},

badgeText:{
color:"#fff",
fontSize:11,
fontWeight:"700"
},

deleteAllBtn:{
width:38,
height:38,
borderRadius:10,
backgroundColor:"rgba(255,255,255,0.2)",
alignItems:"center",
justifyContent:"center"
},

toolbar:{
flexDirection:"row",
justifyContent:"space-between",
padding:16
},

filterRow:{
flexDirection:"row"
},

filterTab:{
paddingHorizontal:14,
paddingVertical:6,
borderRadius:20,
borderWidth:1,
borderColor:"#E2E8F0",
backgroundColor:"#fff",
marginRight:8
},

filterTabActive:{
backgroundColor:"#EEF2FF",
borderColor:"#2563EB"
},

filterText:{
fontSize:13,
color:"#64748B"
},

filterTextActive:{
color:"#2563EB",
fontWeight:"700"
},

markAllBtn:{
flexDirection:"row",
alignItems:"center",
paddingHorizontal:12,
paddingVertical:6,
borderRadius:20,
backgroundColor:"#EEF2FF"
},

markAllText:{
fontSize:12,
color:"#2563EB",
fontWeight:"600",
marginLeft:4
},

listContent:{
padding:16
},

card:{
flexDirection:"row",
backgroundColor:"#fff",
borderRadius:14,
padding:14,
marginBottom:12,
borderWidth:1,
borderColor:"#E2E8F0"
},

cardRead:{
backgroundColor:"#F1F5F9"
},

iconWrap:{
width:46,
height:46,
borderRadius:14,
alignItems:"center",
justifyContent:"center",
marginRight:12
},

cardContent:{
flex:1
},

cardTopRow:{
flexDirection:"row",
justifyContent:"space-between"
},

cardTitle:{
fontSize:14,
fontWeight:"700",
color:"#0F172A"
},

cardTitleRead:{
color:"#64748B"
},

cardTime:{
fontSize:11,
color:"#94A3B8"
},

cardMsg:{
fontSize:13,
color:"#475569",
marginTop:4
},

cardMsgRead:{
color:"#94A3B8"
},

cardActions:{
flexDirection:"row",
marginTop:10
},

actionBtn:{
flexDirection:"row",
alignItems:"center",
marginRight:12
},

actionText:{
fontSize:12,
fontWeight:"600",
marginLeft:4
}

});