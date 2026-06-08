import React, {useState, useCallback} from "react";
import {
View,
Text,
StyleSheet,
FlatList,
TouchableOpacity,
StatusBar,
Image,
ScrollView,
SafeAreaView,
Alert,
BackHandler
} from "react-native";

import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";
import {useNavigation, useFocusEffect} from "@react-navigation/native";


const studentRequests = [

{
id:"st1",
name:"Arjun Lattupalli",
course:"B.Tech Computer Science",
college:"Anna University",
interest:"React Native Development",
avatar:"https://i.pravatar.cc/150?img=11"
},

{
id:"st2",
name:"Rahul Verma",
course:"B.Tech Information Technology",
college:"Delhi University",
interest:"Frontend Development",
avatar:"https://i.pravatar.cc/150?img=12"
},

{
id:"st3",
name:"Priya Sharma",
course:"MCA",
college:"JNTU Hyderabad",
interest:"Mobile App Development",
avatar:"https://i.pravatar.cc/150?img=5"
},

{
id:"st4",
name:"Amit Kumar",
course:"B.Tech Software Engineering",
college:"IIT Delhi",
interest:"Full Stack Development",
avatar:"https://i.pravatar.cc/150?img=3"
},

{
id:"st5",
name:"Sneha Reddy",
course:"B.Tech Computer Science",
college:"Osmania University",
interest:"UI/UX Design",
avatar:"https://i.pravatar.cc/150?img=9"
},

{
id:"st6",
name:"Karthik Rao",
course:"B.Tech Artificial Intelligence",
college:"VIT Vellore",
interest:"Machine Learning",
avatar:"https://i.pravatar.cc/150?img=14"
},

{
id:"st7",
name:"Meera Nair",
course:"M.Tech Data Science",
college:"Amrita University",
interest:"Data Analytics",
avatar:"https://i.pravatar.cc/150?img=32"
},

{
id:"st8",
name:"Sanjay Gupta",
course:"B.Tech Information Technology",
college:"SRM University",
interest:"Backend Development",
avatar:"https://i.pravatar.cc/150?img=22"
},

{
id:"st9",
name:"Anjali Mehta",
course:"BCA",
college:"Mumbai University",
interest:"Web Development",
avatar:"https://i.pravatar.cc/150?img=41"
},

{
id:"st10",
name:"Rohit Nair",
course:"B.Tech Cyber Security",
college:"Amity University",
interest:"Cyber Security",
avatar:"https://i.pravatar.cc/150?img=17"
},

{
id:"st11",
name:"Pooja Singh",
course:"MCA",
college:"Pune University",
interest:"Cloud Computing",
avatar:"https://i.pravatar.cc/150?img=45"
},

{
id:"st12",
name:"Vikram Patel",
course:"B.Tech Computer Science",
college:"NIT Surat",
interest:"DevOps Engineering",
avatar:"https://i.pravatar.cc/150?img=24"
}

]



const StudentCard = ({item}) => {

const navigation = useNavigation()

const handleAccept = () => {

Alert.alert("Accepted","Student request accepted")

}

const handleReject = () => {

Alert.alert("Rejected","Student request rejected")

}

return(

<View style={styles.card}>

<Image source={{uri:item.avatar}} style={styles.avatar}/>

<View style={{flex:1}}>

<Text style={styles.name}>
{item.name}
</Text>

<Text style={styles.course}>
{item.course}
</Text>

<Text style={styles.college}>
{item.college}
</Text>

<View style={styles.tag}>

<Icon name="bulb-outline" size={12} color="#2563EB"/>

<Text style={styles.tagText}>
Interested in {item.interest}
</Text>

</View>


<View style={styles.btnRow}>

<TouchableOpacity
style={styles.acceptBtn}
onPress={handleAccept}
>

<Text style={styles.acceptText}>
Accept
</Text>

</TouchableOpacity>


<TouchableOpacity
style={styles.rejectBtn}
onPress={handleReject}
>

<Text style={styles.rejectText}>
Reject
</Text>

</TouchableOpacity>

</View>

</View>

</View>

)

}





const EmployeeHome = () => {

const navigation = useNavigation()

const [requests] = useState(studentRequests)


useFocusEffect(
useCallback(()=>{

const onBackPress = ()=>{

Alert.alert(
"Exit App",
"Are you sure you want to exit?",
[
{text:"Cancel",style:"cancel"},
{text:"Exit",onPress:()=>BackHandler.exitApp()}
]
)

return true

}

BackHandler.addEventListener("hardwareBackPress",onBackPress)

return ()=>BackHandler.removeEventListener("hardwareBackPress",onBackPress)

},[])
)


return(

<SafeAreaView style={styles.container}>

<StatusBar barStyle="light-content" translucent backgroundColor="transparent"/>


{/* HEADER */}

<LinearGradient
colors={['#0F172A','#2563EB','#F97316']}
style={styles.gradientHeader}
>

<View style={styles.header}>

<View>

<Text style={styles.welcome}>
Hello Rahul 👋
</Text>

<Text style={styles.subtitle}>
Manage your student connections
</Text>

</View>


<TouchableOpacity
style={styles.notifBtn}
onPress={()=>navigation.navigate("EmployeeNotifications")}
>

<Icon name="notifications-outline" size={22} color="#fff"/>

</TouchableOpacity>

</View>

</LinearGradient>



<ScrollView showsVerticalScrollIndicator={false}>



{/* DASHBOARD STATS */}

<View style={styles.statsRow}>

<TouchableOpacity style={styles.statCard} onPress={()=>navigation.navigate("EmployeeConnections")}>

<Icon name="people-outline" size={22} color="#2563EB"/>

<Text style={styles.statNumber}>
15
</Text>

<Text style={styles.statLabel}>
Connections
</Text>

</TouchableOpacity>


<TouchableOpacity style={styles.statCard} onPress={()=> navigation.navigate("EmployeeRequests")}>

<Icon name="person-add-outline" size={22} color="#F97316"/>

<Text style={styles.statNumber}>
3
</Text>

<Text style={styles.statLabel}>
Requests
</Text>

</TouchableOpacity>


<TouchableOpacity style={styles.statCard} onPress={()=> navigation.navigate("EmployeeMessages")}>

<Icon name="chatbubble-outline" size={22} color="#10B981"/>

<Text style={styles.statNumber}>
8
</Text>

<Text style={styles.statLabel}>
Messages
</Text>

</TouchableOpacity>

</View>



{/* REQUESTS */}

<Text style={styles.sectionTitle}>
Student Requests
</Text>


<View style={{paddingHorizontal:16}}>

<FlatList
data={requests}
keyExtractor={(item)=>item.id}
renderItem={({item})=>(
<StudentCard item={item}/>
)}
scrollEnabled={false}
/>

</View>


<View style={{height:40}}/>

</ScrollView>

</SafeAreaView>

)

}

export default EmployeeHome



/* =========================
   STYLES
========================= */

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#F8FAFC"
},

gradientHeader:{
paddingTop:24,
paddingBottom:20
},

header:{
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
paddingHorizontal:20,
paddingVertical:15
},

welcome:{
fontSize:22,
fontWeight:"700",
color:"#fff"
},

subtitle:{
color:"#E2E8F0",
marginTop:3
},

notifBtn:{
width:40,
height:40,
borderRadius:20,
backgroundColor:"rgba(255,255,255,0.2)",
alignItems:"center",
justifyContent:"center"
},

statsRow:{
flexDirection:"row",
justifyContent:"space-between",
paddingHorizontal:16,
marginTop:20
},

statCard:{
flex:1,
backgroundColor:"#fff",
borderRadius:12,
alignItems:"center",
paddingVertical:16,
marginHorizontal:4,
borderWidth:1,
borderColor:"#E2E8F0"
},

statNumber:{
fontSize:18,
fontWeight:"700",
marginTop:4
},

statLabel:{
fontSize:12,
color:"#64748B"
},

sectionTitle:{
fontSize:16,
fontWeight:"700",
marginHorizontal:16,
marginTop:25,
marginBottom:10
},

card:{
flexDirection:"row",
backgroundColor:"#fff",
borderRadius:12,
padding:12,
marginBottom:10,
borderWidth:1,
borderColor:"#E2E8F0"
},

avatar:{
width:55,
height:55,
borderRadius:28,
marginRight:10
},

name:{
fontWeight:"700",
fontSize:14
},

course:{
fontSize:12,
color:"#475569"
},

college:{
fontSize:12,
color:"#64748B"
},

tag:{
flexDirection:"row",
alignItems:"center",
marginTop:4
},

tagText:{
fontSize:12,
marginLeft:4,
color:"#2563EB"
},

btnRow:{
flexDirection:"row",
marginTop:8
},

acceptBtn:{
backgroundColor:"#10B981",
paddingHorizontal:12,
paddingVertical:6,
borderRadius:8,
marginRight:8
},

acceptText:{
color:"#fff",
fontSize:12,
fontWeight:"600"
},

rejectBtn:{
borderWidth:1,
borderColor:"#EF4444",
paddingHorizontal:12,
paddingVertical:6,
borderRadius:8
},

rejectText:{
color:"#EF4444",
fontSize:12,
fontWeight:"600"
}

})