import React, { useState } from 'react';
import {
View,
Text,
StyleSheet,
FlatList,
TouchableOpacity,
StatusBar,
SafeAreaView,
Alert
} from 'react-native';

import LinearGradient from "react-native-linear-gradient";
import Icon from 'react-native-vector-icons/Ionicons';
import { rHeight } from '../../Themes/pixalSizes';

/* ─────────────────────────────
   STATIC DATA
───────────────────────────── */

const INITIAL_NOTIFICATIONS = [

{
id:'1',
read:false,
time:'2 min ago',
type:'connection',
icon:'person-add-outline',
color:'#10B981',
bg:'#ECFDF5',
title:'New Connection Request',
message:'Arjun Lattupalli requested to connect with you'
},

{
id:'2',
read:false,
time:'10 min ago',
type:'message',
icon:'chatbubble-ellipses-outline',
color:'#6366F1',
bg:'#EEF2FF',
title:'New Message',
message:'Rahul Verma sent you a message'
},

{
id:'3',
read:false,
time:'30 min ago',
type:'profile_view',
icon:'eye-outline',
color:'#F59E0B',
bg:'#FFFBEB',
title:'Profile Viewed',
message:'A student viewed your profile'
},

{
id:'4',
read:false,
time:'1 hr ago',
type:'interview',
icon:'calendar-outline',
color:'#8B5CF6',
bg:'#F5F3FF',
title:'Interview Request',
message:'Priya requested a mentorship interview'
},

{
id:'5',
read:true,
time:'2 hrs ago',
type:'connection',
icon:'person-add-outline',
color:'#10B981',
bg:'#ECFDF5',
title:'Connection Accepted',
message:'Rahul Verma accepted your connection'
},

{
id:'6',
read:true,
time:'3 hrs ago',
type:'tip',
icon:'bulb-outline',
color:'#F97316',
bg:'#FFF7ED',
title:'Mentor Tip',
message:'Respond quickly to increase your mentorship rating'
},

{
id:'7',
read:false,
time:'4 hrs ago',
type:'message',
icon:'chatbubble-ellipses-outline',
color:'#6366F1',
bg:'#EEF2FF',
title:'New Message',
message:'A student asked about React Native roadmap'
},

{
id:'8',
read:true,
time:'Yesterday',
type:'profile_view',
icon:'eye-outline',
color:'#F59E0B',
bg:'#FFFBEB',
title:'Profile Viewed',
message:'Your profile received 12 views today'
}

];

/* ─────────────────────────────
   COMPONENT
───────────────────────────── */

const EmployeeNotifications = ({ navigation }) => {

const [notifications,setNotifications] = useState(INITIAL_NOTIFICATIONS);
const [filter,setFilter] = useState('all');

const unreadCount = notifications.filter(n=>!n.read).length;

const displayed = filter === 'unread'
? notifications.filter(n=>!n.read)
: notifications;


/* MARK READ */

const markAsRead = (id)=>{

setNotifications(prev =>
prev.map(n => n.id === id ? {...n,read:true} : n)
)

};


/* DELETE ONE */

const deleteOne = (id)=>{

setNotifications(prev =>
prev.filter(n => n.id !== id)
)

};


/* MARK ALL */

const markAllRead = ()=>{

setNotifications(prev =>
prev.map(n => ({...n,read:true}))
)

};


/* DELETE ALL */

const deleteAll = ()=>{

Alert.alert(
'Delete All',
'Are you sure you want to delete all notifications?',
[
{ text:'Cancel',style:'cancel' },
{
text:'Delete',
style:'destructive',
onPress:()=>setNotifications([])
}
]
)

};


/* RENDER ITEM */

const renderItem = ({item}) => (

<View style={[styles.card,item.read && styles.cardRead]}>

<View style={[styles.iconWrap,{backgroundColor:item.bg}]}>
<Icon name={item.icon} size={22} color={item.color}/>
</View>

<View style={styles.cardContent}>

<View style={styles.cardTopRow}>

<Text style={[styles.cardTitle,item.read && styles.cardTitleRead]}>
{item.title}
</Text>

<Text style={styles.cardTime}>
{item.time}
</Text>

</View>

<Text style={[styles.cardMsg,item.read && styles.cardMsgRead]}>
{item.message}
</Text>

<View style={styles.cardActions}>

{!item.read && (

<TouchableOpacity
onPress={()=>markAsRead(item.id)}
style={styles.actionBtn}
>

<Icon name="checkmark-circle-outline" size={14} color="#2563EB"/>

<Text style={[styles.actionText,{color:'#2563EB'}]}>
Mark read
</Text>

</TouchableOpacity>

)}

<TouchableOpacity
onPress={()=>deleteOne(item.id)}
style={styles.actionBtn}
>

<Icon name="trash-outline" size={14} color="#EF4444"/>

<Text style={[styles.actionText,{color:'#EF4444'}]}>
Delete
</Text>

</TouchableOpacity>

</View>

</View>

</View>

);


/* ─────────────────────────────
   UI
───────────────────────────── */

return(

<SafeAreaView style={styles.container}>

<StatusBar barStyle="light-content" translucent backgroundColor="transparent"/>

<LinearGradient
colors={['#0F172A','#2563EB','#F97316']}
style={styles.gradientHeader}
>

<View style={styles.header}>

<TouchableOpacity
onPress={()=>navigation?.goBack()}
style={styles.backBtn}
>

<Icon name="arrow-back" size={22} color="#fff"/>

</TouchableOpacity>

<View style={styles.headerCenter}>

<Text style={styles.headerTitle}>
Notifications
</Text>

{unreadCount > 0 && (

<View style={styles.badge}>
<Text style={styles.badgeText}>
{unreadCount}
</Text>
</View>

)}

</View>

<TouchableOpacity
onPress={deleteAll}
style={styles.deleteAllBtn}
>

<Icon name="trash-outline" size={18} color="#fff"/>

</TouchableOpacity>

</View>

</LinearGradient>


{/* FILTER */}

<View style={styles.toolbar}>

<View style={styles.filterRow}>

<TouchableOpacity
onPress={()=>setFilter('all')}
style={[
styles.filterTab,
filter==='all' && styles.filterTabActive
]}
>

<Text style={[
styles.filterText,
filter==='all' && styles.filterTextActive
]}>
All ({notifications.length})
</Text>

</TouchableOpacity>


<TouchableOpacity
onPress={()=>setFilter('unread')}
style={[
styles.filterTab,
filter==='unread' && styles.filterTabActive
]}
>

<Text style={[
styles.filterText,
filter==='unread' && styles.filterTextActive
]}>
Unread ({unreadCount})
</Text>

</TouchableOpacity>

</View>


{unreadCount > 0 && (

<TouchableOpacity
onPress={markAllRead}
style={styles.markAllBtn}
>

<Icon name="checkmark-done-outline" size={15} color="#2563EB"/>

<Text style={styles.markAllText}>
Mark all read
</Text>

</TouchableOpacity>

)}

</View>


<FlatList
data={displayed}
keyExtractor={i=>i.id}
renderItem={renderItem}
contentContainerStyle={styles.listContent}
showsVerticalScrollIndicator={false}
/>

</SafeAreaView>

)

};

export default EmployeeNotifications;


/* ─────────────────────────────
   STYLES
───────────────────────────── */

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