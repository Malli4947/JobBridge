import React from "react";
import {
View,
Text,
StyleSheet,
Image,
ScrollView,
TouchableOpacity,
StatusBar,
Alert
} from "react-native";

import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";
import { rWidth } from "../../Themes/pixalSizes";

const EmployeeDetails = ({route,navigation})=>{

const {employee} = route.params || {}

const handleConnect = () => {

const requestData = {
studentId:"student_101",
employeeId:employee.id,
status:"pending"
}

console.log("Connection request",requestData)

Alert.alert("Success","Connection request sent")

}

const handleMessage = () => {

navigation.navigate("ChatScreen",{employee})

}

const handleReferral = () => {

const referralData={
studentId:"student_101",
employeeId:employee.id,
company:employee.company,
role:employee.role
}

console.log("Referral request",referralData)

Alert.alert("Success","Referral request sent")

}

return(

<View style={styles.container}>

<StatusBar barStyle="light-content" backgroundColor="transparent" translucent/>

{/* HEADER GRADIENT */}

<LinearGradient
colors={['#0F172A','#2563EB','#F97316']}
style={styles.header}
>

<TouchableOpacity onPress={()=>navigation.goBack()}>
<Icon name="arrow-back" size={26} color="#fff"/>
</TouchableOpacity>

<Text style={styles.headerTitle}>
Employee Profile
</Text>

<View style={{width:30}}/>

</LinearGradient>



<ScrollView showsVerticalScrollIndicator={false}>

{/* PROFILE CARD */}

<View style={styles.profileCard}>

<View style={styles.avatarWrap}>

<Image
source={{uri:employee?.avatar}}
style={styles.avatar}
/>

<Image
source={{uri:employee?.logo}}
style={styles.companyLogo}
/>

</View>

<Text style={styles.name}>{employee?.name}</Text>
<Text style={styles.role}>{employee?.role}</Text>
<Text style={styles.company}>{employee?.company}</Text>

</View>



{/* INFO */}

<View style={styles.infoRow}>

<View style={styles.infoCard}>
<Icon name="briefcase-outline" size={22} color="#2563EB"/>
<Text style={styles.infoLabel}>Experience</Text>
<Text style={styles.infoValue}>{employee?.experience}</Text>
</View>

<View style={styles.infoCard}>
<Icon name="location-outline" size={22} color="#2563EB"/>
<Text style={styles.infoLabel}>Location</Text>
<Text style={styles.infoValue}>{employee?.location}</Text>
</View>

</View>



{/* SKILLS */}

<View style={styles.section}>

<Text style={styles.sectionTitle}>Skills</Text>

<View style={styles.tagWrap}>

{employee?.skills?.map((item,index)=>(
<View key={index} style={styles.tag}>
<Text style={styles.tagText}>{item}</Text>
</View>
))}

</View>

</View>



{/* ABOUT */}

<View style={styles.section}>

<Text style={styles.sectionTitle}>About</Text>

<Text style={styles.bio}>

Hi! I'm {employee?.name}, working as a {employee?.role} at {employee?.company}.
I have {employee?.experience} of experience and enjoy helping students learn
about career opportunities and required skills.

</Text>

</View>



{/* ADVICE */}

<View style={styles.section}>

<Text style={styles.sectionTitle}>Advice for Students</Text>

<View style={styles.adviceCard}>

<Icon name="bulb-outline" size={20} color="#F97316"/>

<Text style={styles.adviceText}>
Build real projects, strengthen fundamentals, and stay consistent.
Practical experience matters more than theory.
</Text>

</View>

</View>



{/* ACTION BUTTONS */}

<View style={styles.actionRow}>

<TouchableOpacity
style={styles.connectBtn}
onPress={handleConnect}
>
<Text style={styles.connectText}>Connect</Text>
</TouchableOpacity>

<TouchableOpacity
style={styles.messageBtn}
onPress={handleMessage}
>
<Text style={styles.messageText}>Message</Text>
</TouchableOpacity>

</View>



{/* REFERRAL */}

<TouchableOpacity
style={styles.referralBtn}
onPress={handleReferral}
>

<Icon name="git-branch-outline" size={18} color="#fff"/>

<Text style={styles.referralText}>
Request Referral
</Text>

</TouchableOpacity>

<View style={{height:40}}/>

</ScrollView>

</View>

)

}

export default EmployeeDetails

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
alignItems:"center",
// justifyContent:"space-between"
},

headerTitle:{
color:"#fff",
fontSize:18,
fontWeight:"700",
marginLeft:rWidth(12)
},



profileCard:{
backgroundColor:"#fff",
marginHorizontal:20,
marginTop:20,
borderRadius:20,
padding:25,
alignItems:"center",
shadowColor:"#000",
shadowOpacity:0.1,
shadowRadius:10,
elevation:5
},

avatarWrap:{
position:"relative"
},

avatar:{
width:110,
height:110,
borderRadius:60
},

companyLogo:{
width:28,
height:28,
borderRadius:6,
position:"absolute",
bottom:0,
right:0
},

name:{
fontSize:20,
fontWeight:"700",
marginTop:10,
color:'#070707'
},

role:{
fontSize:15,
color:"#475569"
},

company:{
color:"#64748B"
},



infoRow:{
flexDirection:"row",
justifyContent:"space-around",
marginTop:25
},

infoCard:{
alignItems:"center",
backgroundColor:"#fff",
padding:15,
borderRadius:12,
width:"40%",
elevation:2
},

infoLabel:{
marginTop:5,
fontSize:12,
color:"#64748B"
},

infoValue:{
fontWeight:"700",
marginTop:3,
color:'#070707'
},



section:{
marginTop:25,
paddingHorizontal:20
},

sectionTitle:{
fontSize:16,
fontWeight:"700",
marginBottom:10,
color:'#070707'
},

tagWrap:{
flexDirection:"row",
flexWrap:"wrap"
},

tag:{
backgroundColor:"#EEF2FF",
paddingHorizontal:10,
paddingVertical:6,
borderRadius:20,
marginRight:8,
marginBottom:8
},

tagText:{
fontSize:12,
color:'#070707'
},



bio:{
color:"#475569",
lineHeight:22
},



adviceCard:{
flexDirection:"row",
backgroundColor:"#fff",
padding:12,
borderRadius:10,
elevation:2
},

adviceText:{
marginLeft:8,
flex:1,
color:"#475569"
},



actionRow:{
flexDirection:"row",
justifyContent:"center",
marginTop:25
},

connectBtn:{
backgroundColor:"#2563EB",
paddingVertical:10,
paddingHorizontal:25,
borderRadius:10,
marginRight:10
},

connectText:{
color:"#fff",
fontWeight:"700"
},

messageBtn:{
borderWidth:1,
borderColor:"#2563EB",
paddingVertical:10,
paddingHorizontal:25,
borderRadius:10
},

messageText:{
color:"#2563EB",
fontWeight:"700"
},



referralBtn:{
flexDirection:"row",
backgroundColor:"#F97316",
margin:20,
padding:15,
borderRadius:12,
alignItems:"center",
justifyContent:"center"
},

referralText:{
color:"#fff",
fontWeight:"700",
marginLeft:6
}

})