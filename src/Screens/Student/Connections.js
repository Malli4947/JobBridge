import React from "react";
import {
View,
Text,
StyleSheet,
FlatList,
TouchableOpacity,
StatusBar,
Image,
SafeAreaView
} from "react-native";

import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";


/* ==========================
   STATIC DATA
========================== */

const connections = [

{
id:"1",
name:"Rahul Sharma",
role:"Frontend Developer",
company:"Google",
location:"Hyderabad",
status:"Connected",
experience:"3.3 yrs",
skills:["React Native","Redux","Firebase"],
avatar:"https://i.pravatar.cc/150?img=11",
logo:"https://logo.clearbit.com/google.com"
},

{
id:"2",
name:"Priya Menon",
role:"Backend Developer",
company:"Amazon",
location:"Bangalore",
status:"Pending",
experience:"4 yrs",
skills:["Node.js","MongoDB","Express"],
avatar:"https://i.pravatar.cc/150?img=5",
logo:"https://logo.clearbit.com/amazon.com"
},

{
id:"3",
name:"Arjun Patel",
role:"React Native Developer",
company:"Swiggy",
location:"Bangalore",
status:"Connected",
experience:"4 yrs",
skills:["React Native","Redux","Firebase"],
avatar:"https://i.pravatar.cc/150?img=15",
logo:"https://logo.clearbit.com/swiggy.com"
},

{
id:"4",
name:"Meera Pillai",
role:"Product Designer",
company:"Figma",
location:"Remote",
status:"Connected",
experience:"3 yrs",
skills:["Docker","Kubernetes","AWS"],
avatar:"https://i.pravatar.cc/150?img=32",
logo:"https://logo.clearbit.com/figma.com"
},

{
id:"5",
name:"Nikhil Verma",
role:"Data Scientist",
company:"Microsoft",
location:"Bangalore",
status:"Pending",
experience:"4 yrs",
skills:["Docker","Kubernetes","AWS"],
avatar:"https://i.pravatar.cc/150?img=20",
logo:"https://logo.clearbit.com/microsoft.com"
}

]



/* ==========================
   COMPONENT
========================== */

const Connections = ({navigation}) => {


const renderItem = ({item}) => {

return(

<View style={styles.card}>

<View style={styles.topRow}>

<Image
source={{uri:item.avatar}}
style={styles.avatar}
/>

<View style={{flex:1}}>

<Text style={styles.name}>
{item.name}
</Text>

<Text style={styles.role}>
{item.role}
</Text>

<View style={styles.companyRow}>

{/* <Image
source={{uri:item.logo}}
style={styles.logo}
/> */}

<Text style={styles.company}>
{item.company}
</Text>

</View>

</View>


<View style={[
styles.statusBadge,
item.status==="Connected" ? styles.connected : styles.pending
]}>

<Text style={styles.statusText}>
{item.status}
</Text>

</View>

</View>



{/* ACTION BUTTONS */}

<View style={styles.actions}>

<TouchableOpacity style={styles.messageBtn} onPress={()=> navigation.navigate("ChatScreen")}>
<Icon name="chatbubble-outline" size={16} color="#fff"/>
<Text style={styles.messageText}>Message</Text>
</TouchableOpacity>

<TouchableOpacity style={styles.profileBtn} onPress={()=> navigation.navigate("EmployeeDetails",{employee:item})}>
<Text style={styles.profileText}>View Profile</Text>
</TouchableOpacity>

</View>

</View>

)

}



return (

<SafeAreaView style={styles.container}>

<StatusBar barStyle="light-content" translucent backgroundColor="transparent"/>


{/* HEADER */}

<LinearGradient
colors={['#0F172A','#2563EB','#F97316']}
style={styles.header}
>

<Text style={styles.headerTitle}>
Your Connections
</Text>

<Text style={styles.headerSubtitle}>
Network with professionals
</Text>

</LinearGradient>



{/* LIST */}

<FlatList
data={connections}
keyExtractor={(item)=>item.id}
renderItem={renderItem}
contentContainerStyle={styles.list}
/>


</SafeAreaView>

)

}

export default Connections



/* ==========================
   STYLES
========================== */

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#F8FAFC"
},


header:{
paddingTop:32,
paddingBottom:25,
paddingHorizontal:20
},

headerTitle:{
fontSize:22,
fontWeight:"700",
color:"#fff"
},

headerSubtitle:{
color:"#E2E8F0",
marginTop:4
},


list:{
padding:16
},



card:{
backgroundColor:"#fff",
borderRadius:14,
padding:14,
marginBottom:12,
borderWidth:1,
borderColor:"#E2E8F0",

shadowColor:"#64748B",
shadowOffset:{width:0,height:2},
shadowOpacity:0.08,
shadowRadius:6,
elevation:3
},



topRow:{
flexDirection:"row",
alignItems:"center"
},



avatar:{
width:55,
height:55,
borderRadius:30,
marginRight:12
},



name:{
fontSize:14,
fontWeight:"700",
color:"#0F172A"
},

role:{
fontSize:12,
color:"#64748B",
fontWeight:'bold'
},



companyRow:{
flexDirection:"row",
alignItems:"center",
marginTop:4
},

logo:{
width:16,
height:16,
// marginRight:5
},

company:{
fontSize:12,
color:"#475569",
fontWeight:'bold'
},



statusBadge:{
paddingHorizontal:10,
paddingVertical:4,
borderRadius:20
},

connected:{
backgroundColor:"#DCFCE7"
},

pending:{
backgroundColor:"#FEF9C3"
},

statusText:{
fontSize:11,
fontWeight:"600",
color:'#070707'
},



actions:{
flexDirection:"row",
marginTop:12
},

messageBtn:{
flexDirection:"row",
alignItems:"center",
backgroundColor:"#2563EB",
paddingVertical:6,
paddingHorizontal:12,
borderRadius:8,
marginRight:10
},

messageText:{
color:"#fff",
fontSize:12,
fontWeight:"600",
marginLeft:4
},



profileBtn:{
borderWidth:1,
borderColor:"#2563EB",
paddingVertical:6,
paddingHorizontal:12,
borderRadius:8
},

profileText:{
color:"#2563EB",
fontSize:12,
fontWeight:"600"
}

})