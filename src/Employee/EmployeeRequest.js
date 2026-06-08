import React from "react";
import {
View,
Text,
StyleSheet,
FlatList,
TouchableOpacity,
Image,
StatusBar,
Alert,
SafeAreaView
} from "react-native";

import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";


const requests = [
{
id:"1",
name:"Arjun Lattupalli",
course:"B.Tech Computer Science",
college:"Anna University",
interest:"React Native Development",
avatar:"https://i.pravatar.cc/150?img=11"
},
{
id:"2",
name:"Rahul Verma",
course:"B.Tech Information Technology",
college:"Delhi University",
interest:"Frontend Development",
avatar:"https://i.pravatar.cc/150?img=12"
},
{
id:"3",
name:"Priya Sharma",
course:"MCA",
college:"JNTU Hyderabad",
interest:"Mobile App Development",
avatar:"https://i.pravatar.cc/150?img=5"
},
{
id:"4",
name:"Amit Kumar",
course:"B.Tech Software Engineering",
college:"IIT Delhi",
interest:"Full Stack Development",
avatar:"https://i.pravatar.cc/150?img=3"
},
{
id:"5",
name:"Sneha Reddy",
course:"B.Tech Computer Science",
college:"Osmania University",
interest:"UI/UX Design",
avatar:"https://i.pravatar.cc/150?img=9"
},
{
id:"6",
name:"Karthik Rao",
course:"B.Tech Artificial Intelligence",
college:"VIT Vellore",
interest:"Machine Learning",
avatar:"https://i.pravatar.cc/150?img=14"
},
{
id:"7",
name:"Meera Nair",
course:"M.Tech Data Science",
college:"Amrita University",
interest:"Data Analytics",
avatar:"https://i.pravatar.cc/150?img=32"
},
{
id:"8",
name:"Sanjay Gupta",
course:"B.Tech Information Technology",
college:"SRM University",
interest:"Backend Development",
avatar:"https://i.pravatar.cc/150?img=22"
},
{
id:"9",
name:"Anjali Mehta",
course:"BCA",
college:"Mumbai University",
interest:"Web Development",
avatar:"https://i.pravatar.cc/150?img=41"
},
{
id:"10",
name:"Rohit Nair",
course:"B.Tech Cyber Security",
college:"Amity University",
interest:"Cyber Security",
avatar:"https://i.pravatar.cc/150?img=17"
},
{
id:"11",
name:"Pooja Singh",
course:"MCA",
college:"Pune University",
interest:"Cloud Computing",
avatar:"https://i.pravatar.cc/150?img=45"
},
{
id:"12",
name:"Vikram Patel",
course:"B.Tech Computer Science",
college:"NIT Surat",
interest:"DevOps Engineering",
avatar:"https://i.pravatar.cc/150?img=24"
}
]


const EmployeeRequest = () => {

const accept = () => Alert.alert("Accepted","Student added to connections")

const reject = () => Alert.alert("Rejected","Request rejected")


const renderItem = ({item}) => (

<View style={styles.card}>

<Image source={{uri:item.avatar}} style={styles.avatar}/>

<View style={{flex:1}}>

<Text style={styles.name}>{item.name}</Text>
<Text style={styles.course}>{item.course}</Text>
<Text style={styles.college}>{item.college}</Text>

<View style={styles.tag}>
<Icon name="bulb-outline" size={12} color="#2563EB"/>
<Text style={styles.tagText}>Interested in {item.interest}</Text>
</View>

<View style={styles.btnRow}>

<TouchableOpacity style={styles.acceptBtn} onPress={accept}>
<Text style={styles.acceptText}>Accept</Text>
</TouchableOpacity>

<TouchableOpacity style={styles.rejectBtn} onPress={reject}>
<Text style={styles.rejectText}>Reject</Text>
</TouchableOpacity>

</View>

</View>

</View>

)


return(

<SafeAreaView style={styles.container}>

<StatusBar barStyle="light-content" translucent backgroundColor="transparent"/>

<LinearGradient
colors={['#0F172A','#2563EB','#F97316']}
style={styles.header}
>

<Text style={styles.headerTitle}>
 Requests
</Text>


</LinearGradient>


<FlatList
data={requests}
keyExtractor={(item)=>item.id}
renderItem={renderItem}
contentContainerStyle={{padding:16}}
/>

</SafeAreaView>

)

}

export default EmployeeRequest


const styles = StyleSheet.create({

container:{flex:1,backgroundColor:"#F8FAFC"},


header:{
paddingHorizontal:20,
paddingVertical:20,
paddingTop:32
},

headerTitle:{
fontSize:22,
fontWeight:"700",
color:"#FFF"
},

card:{
flexDirection:"row",
backgroundColor:"#fff",
borderRadius:12,
padding:12,
marginBottom:12,
borderWidth:1,
borderColor:"#E2E8F0"
},

avatar:{
width:55,
height:55,
borderRadius:28,
marginRight:10
},

name:{fontWeight:"700",fontSize:14},

course:{fontSize:12,color:"#475569"},

college:{fontSize:12,color:"#64748B"},

tag:{flexDirection:"row",alignItems:"center",marginTop:4},

tagText:{fontSize:12,marginLeft:4,color:"#2563EB"},

btnRow:{flexDirection:"row",marginTop:8},

acceptBtn:{
backgroundColor:"#10B981",
paddingHorizontal:12,
paddingVertical:6,
borderRadius:8,
marginRight:8
},

acceptText:{color:"#fff",fontSize:12,fontWeight:"600"},

rejectBtn:{
borderWidth:1,
borderColor:"#EF4444",
paddingHorizontal:12,
paddingVertical:6,
borderRadius:8
},

rejectText:{color:"#EF4444",fontSize:12,fontWeight:"600"}

})