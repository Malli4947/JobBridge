import React from 'react';
import {
View,
Text,
StyleSheet,
StatusBar,
FlatList,
TouchableOpacity,
ScrollView,
Image,
Alert
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import {useNavigation} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';
import { rWidth } from '../Themes/pixalSizes';

const EmployeeProfile = () => {

const navigation = useNavigation();

const handleLogout = () => {

Alert.alert(
'Alert!',
'Are you sure you want to logout?',
[
{ text:'Cancel', style:'cancel' },
{
text:'Ok',
onPress:()=>navigation.reset({
index:0,
routes:[{name:'Splash'}]
})
}
]
)

}

const profileData = {

name:'Rahul Sharma',
role:'Senior React Native Developer',
company:'Google',
location:'Hyderabad, India',
experience:'5 Years',
skills:['React Native','Redux','Firebase','Node.js','TypeScript'],
avatar:'https://i.pravatar.cc/300'

}

const renderSkill = ({item}) => (

<View style={styles.skillChip}>
<Text style={styles.skillText}>{item}</Text>
</View>

)

return(

<View style={styles.container}>

<StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

<LinearGradient
colors={['#0F172A','#2563EB','#F97316']}
style={styles.header}
>

<Text style={styles.headerTitle}>
Profile
</Text>

<View style={{width:30}}/>

</LinearGradient>



<ScrollView
showsVerticalScrollIndicator={false}
contentContainerStyle={{padding:16}}
>

{/* PROFILE CARD */}

<View style={styles.profileCard}>

<Image
source={{uri:profileData.avatar}}
style={styles.avatar}
/>

<Text style={styles.name}>
{profileData.name}
</Text>

<Text style={styles.role}>
{profileData.role}
</Text>

<View style={styles.locationRow}>

<Icon name="location-outline" size={16} color="#64748B"/>

<Text style={styles.location}>
{profileData.location}
</Text>

</View>

<View style={styles.locationRow}>

<Icon name="business-outline" size={16} color="#64748B"/>

<Text style={styles.location}>
{profileData.company}
</Text>

</View>

<View style={styles.statsRow}>

<View style={styles.statBox}>
<Text style={styles.statNumber}>
{profileData.experience}
</Text>
<Text style={styles.statLabel}>
Experience
</Text>
</View>

<View style={styles.statBox}>
<Text style={styles.statNumber}>
25
</Text>
<Text style={styles.statLabel}>
Students
</Text>
</View>

<View style={styles.statBox}>
<Text style={styles.statNumber}>
18
</Text>
<Text style={styles.statLabel}>
Connections
</Text>
</View>

</View>

</View>



{/* SKILLS */}

<View style={styles.card}>

<View style={styles.sectionHeader}>

<Icon name="construct-outline" size={20} color="#2563EB"/>

<Text style={styles.sectionTitle}>
Skills
</Text>

</View>

<FlatList
data={profileData.skills}
keyExtractor={(item,index)=>index.toString()}
renderItem={renderSkill}
horizontal
showsHorizontalScrollIndicator={false}
/>

</View>



{/* ACTIONS */}

<View style={styles.card}>

<TouchableOpacity
style={styles.menuItem}
onPress={()=>navigation.navigate("EmployeeProfileEdit")}
>

<Icon name="create-outline" size={20} color="#2563EB"/>

<Text style={styles.menuText}>
Edit Profile
</Text>

<Icon name="chevron-forward-outline" size={20} color="#94A3B8"/>

</TouchableOpacity>


<TouchableOpacity
style={styles.menuItem}
onPress={()=>navigation.navigate("EmployeeNotifications")}
>

<Icon name="notifications-outline" size={20} color="#2563EB"/>

<Text style={styles.menuText}>
Notifications
</Text>

<Icon name="chevron-forward-outline" size={20} color="#94A3B8"/>

</TouchableOpacity>


<TouchableOpacity
style={styles.menuItem}
onPress={()=>navigation.navigate("EmployeeHelp")}
>

<Icon name="help-circle-outline" size={20} color="#2563EB"/>

<Text style={styles.menuText}>
Help & Support
</Text>

<Icon name="chevron-forward-outline" size={20} color="#94A3B8"/>

</TouchableOpacity>


<TouchableOpacity
style={styles.menuItem}
onPress={()=>navigation.navigate("EmployeeAbout")}
>

<Icon name="information-circle-outline" size={20} color="#2563EB"/>

<Text style={styles.menuText}>
About Us
</Text>

<Icon name="chevron-forward-outline" size={20} color="#94A3B8"/>

</TouchableOpacity>


<TouchableOpacity
style={styles.menuItem}
onPress={()=>navigation.navigate("EmployeePolicy")}
>

<Icon name="shield-checkmark-outline" size={20} color="#2563EB"/>

<Text style={styles.menuText}>
Privacy Policy
</Text>

<Icon name="chevron-forward-outline" size={20} color="#94A3B8"/>

</TouchableOpacity>


<TouchableOpacity
style={styles.menuItem}
onPress={()=>navigation.navigate("EmployeeTerms")}
>

<Icon name="document-text-outline" size={20} color="#2563EB"/>

<Text style={styles.menuText}>
Terms & Conditions
</Text>

<Icon name="chevron-forward-outline" size={20} color="#94A3B8"/>

</TouchableOpacity>

</View>



{/* LOGOUT */}

<TouchableOpacity
style={styles.logoutBtn}
onPress={handleLogout}
>

<Icon name="log-out-outline" size={20} color="#fff"/>

<Text style={styles.logoutText}>
Logout
</Text>

</TouchableOpacity>


<View style={{height:40}}/>

</ScrollView>

</View>

)

}

export default EmployeeProfile



const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#F8FAFC"
},

header:{
paddingTop:48,
paddingBottom:20,
paddingHorizontal:20,
flexDirection:"row",
alignItems:"center"
},

headerTitle:{
color:"#fff",
fontSize:22,
fontWeight:"700",
marginLeft:rWidth(16)
},

profileCard:{
backgroundColor:'#fff',
borderRadius:18,
padding:20,
alignItems:'center',
borderWidth:1,
borderColor:'#E2E8F0'
},

avatar:{
width:90,
height:90,
borderRadius:50,
marginBottom:10
},

name:{
fontSize:20,
fontWeight:'700',
color:'#0F172A'
},

role:{
color:'#64748B',
marginTop:3
},

locationRow:{
flexDirection:'row',
alignItems:'center',
marginTop:5
},

location:{
marginLeft:4,
color:'#64748B'
},

statsRow:{
flexDirection:'row',
justifyContent:'space-between',
width:'100%',
marginTop:18
},

statBox:{
alignItems:'center'
},

statNumber:{
fontSize:18,
fontWeight:'700',
color:'#2563EB'
},

statLabel:{
fontSize:12,
color:'#64748B'
},

card:{
backgroundColor:'#fff',
borderRadius:16,
padding:16,
marginTop:16,
borderWidth:1,
borderColor:'#E2E8F0'
},

sectionHeader:{
flexDirection:'row',
alignItems:'center',
marginBottom:10
},

sectionTitle:{
fontWeight:'700',
marginLeft:6,
color:'#0F172A'
},

skillChip:{
backgroundColor:'#EEF2FF',
paddingHorizontal:12,
paddingVertical:6,
borderRadius:20,
marginRight:8
},

skillText:{
fontSize:12,
fontWeight:'600',
color:'#2563EB'
},

menuItem:{
flexDirection:'row',
alignItems:'center',
paddingVertical:14,
borderBottomWidth:1,
borderBottomColor:'#F1F5F9'
},

menuText:{
flex:1,
marginLeft:10,
fontSize:14,
fontWeight:'500',
color:'#0F172A'
},

logoutBtn:{
flexDirection:'row',
backgroundColor:'#EF4444',
padding:15,
borderRadius:14,
alignItems:'center',
justifyContent:'center',
marginTop:20
},

logoutText:{
color:'#fff',
fontWeight:'700',
marginLeft:6
}

})