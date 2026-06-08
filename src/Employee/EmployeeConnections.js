import React from "react";
import {
View,
Text,
StyleSheet,
FlatList,
TouchableOpacity,
Image,
StatusBar,
SafeAreaView
} from "react-native";

import LinearGradient from "react-native-linear-gradient";

const connections = [

{
id:"1",
name:"Arjun Lattupalli",
course:"B.Tech Computer Science",
college:"Anna University",
location:"Chennai",
interest:"React Native Development",
skills:["React Native","JavaScript","Redux"],
year:"Final Year",
connectedOn:"12 Mar 2026",
avatar:"https://i.pravatar.cc/150?img=11"
},

{
id:"2",
name:"Rahul Verma",
course:"B.Tech Information Technology",
college:"Delhi University",
location:"Delhi",
interest:"Frontend Development",
skills:["React","HTML","CSS","JavaScript"],
year:"3rd Year",
connectedOn:"10 Mar 2026",
avatar:"https://i.pravatar.cc/150?img=12"
},

{
id:"3",
name:"Priya Sharma",
course:"MCA",
college:"JNTU Hyderabad",
location:"Hyderabad",
interest:"Mobile App Development",
skills:["Flutter","Dart","Firebase"],
year:"Final Year",
connectedOn:"9 Mar 2026",
avatar:"https://i.pravatar.cc/150?img=5"
},

{
id:"4",
name:"Amit Kumar",
course:"B.Tech Software Engineering",
college:"IIT Delhi",
location:"Delhi",
interest:"Full Stack Development",
skills:["Node.js","React","MongoDB"],
year:"Final Year",
connectedOn:"8 Mar 2026",
avatar:"https://i.pravatar.cc/150?img=3"
},

{
id:"5",
name:"Sneha Reddy",
course:"B.Tech Computer Science",
college:"Osmania University",
location:"Hyderabad",
interest:"UI/UX Design",
skills:["Figma","Adobe XD","User Research"],
year:"3rd Year",
connectedOn:"7 Mar 2026",
avatar:"https://i.pravatar.cc/150?img=9"
},

{
id:"6",
name:"Karthik Rao",
course:"B.Tech Artificial Intelligence",
college:"VIT Vellore",
location:"Vellore",
interest:"Machine Learning",
skills:["Python","TensorFlow","Pandas"],
year:"Final Year",
connectedOn:"6 Mar 2026",
avatar:"https://i.pravatar.cc/150?img=14"
},

{
id:"7",
name:"Meera Nair",
course:"M.Tech Data Science",
college:"Amrita University",
location:"Coimbatore",
interest:"Data Analytics",
skills:["Python","Power BI","SQL"],
year:"2nd Year",
connectedOn:"5 Mar 2026",
avatar:"https://i.pravatar.cc/150?img=32"
},

{
id:"8",
name:"Sanjay Gupta",
course:"B.Tech IT",
college:"SRM University",
location:"Chennai",
interest:"Backend Development",
skills:["Node.js","Express","MongoDB"],
year:"Final Year",
connectedOn:"4 Mar 2026",
avatar:"https://i.pravatar.cc/150?img=22"
},

{
id:"9",
name:"Anjali Mehta",
course:"BCA",
college:"Mumbai University",
location:"Mumbai",
interest:"Web Development",
skills:["HTML","CSS","JavaScript"],
year:"2nd Year",
connectedOn:"3 Mar 2026",
avatar:"https://i.pravatar.cc/150?img=41"
},

{
id:"10",
name:"Rohit Nair",
course:"B.Tech Cyber Security",
college:"Amity University",
location:"Noida",
interest:"Cyber Security",
skills:["Ethical Hacking","Network Security"],
year:"Final Year",
connectedOn:"2 Mar 2026",
avatar:"https://i.pravatar.cc/150?img=17"
}

]


const EmployeeConnections = () => {

const renderItem = ({item}) => (

<View style={styles.card}>

<Image source={{uri:item.avatar}} style={styles.avatar}/>

<View>

<Text style={styles.name}>{item.name}</Text>
<Text style={styles.course}>{item.course}</Text>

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

<Text style={styles.headerTitle}>Connections</Text>

</LinearGradient>

<FlatList
data={connections}
keyExtractor={(item)=>item.id}
renderItem={renderItem}
contentContainerStyle={{padding:16}}
/>

</SafeAreaView>

)

}

export default EmployeeConnections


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
padding:12,
borderRadius:12,
marginBottom:12,
alignItems:"center"
},

avatar:{width:50,height:50,borderRadius:25,marginRight:10},

name:{fontWeight:"700",fontSize:14},

course:{fontSize:12,color:"#64748B"}

})