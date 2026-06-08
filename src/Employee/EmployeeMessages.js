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
import Icon from "react-native-vector-icons/Ionicons";

const messages = [

{
id:"1",
name:"Arjun Lattupalli",
course:"B.Tech CSE",
college:"Anna University",
message:"Hi sir I need guidance for React Native development",
time:"2 min ago",
unread:2,
avatar:"https://i.pravatar.cc/150?img=11"
},

{
id:"2",
name:"Priya Sharma",
course:"MCA",
college:"JNTU Hyderabad",
message:"Can you suggest a backend roadmap?",
time:"5 min ago",
unread:1,
avatar:"https://i.pravatar.cc/150?img=5"
},

{
id:"3",
name:"Rahul Verma",
course:"B.Tech IT",
college:"Delhi University",
message:"How should I start learning Node.js?",
time:"10 min ago",
unread:0,
avatar:"https://i.pravatar.cc/150?img=12"
},

{
id:"4",
name:"Sneha Reddy",
course:"B.Tech CSE",
college:"Osmania University",
message:"Can you review my UI/UX portfolio?",
time:"20 min ago",
unread:3,
avatar:"https://i.pravatar.cc/150?img=9"
},

{
id:"5",
name:"Amit Kumar",
course:"B.Tech Software Engineering",
college:"IIT Delhi",
message:"Sir what projects should I build for frontend jobs?",
time:"35 min ago",
unread:0,
avatar:"https://i.pravatar.cc/150?img=3"
},

{
id:"6",
name:"Meera Nair",
course:"M.Tech Data Science",
college:"Amrita University",
message:"I want to switch to Data Science. Any tips?",
time:"1 hr ago",
unread:1,
avatar:"https://i.pravatar.cc/150?img=32"
},

{
id:"7",
name:"Sanjay Gupta",
course:"B.Tech IT",
college:"SRM University",
message:"Can you explain system design basics?",
time:"1 hr ago",
unread:0,
avatar:"https://i.pravatar.cc/150?img=22"
},

{
id:"8",
name:"Anjali Mehta",
course:"BCA",
college:"Mumbai University",
message:"Which technologies are best for full stack?",
time:"2 hrs ago",
unread:0,
avatar:"https://i.pravatar.cc/150?img=41"
},

{
id:"9",
name:"Rohit Nair",
course:"B.Tech Cyber Security",
college:"Amity University",
message:"How should I prepare for coding interviews?",
time:"3 hrs ago",
unread:2,
avatar:"https://i.pravatar.cc/150?img=17"
},

{
id:"10",
name:"Pooja Singh",
course:"MCA",
college:"Pune University",
message:"Can you guide me about cloud computing?",
time:"Yesterday",
unread:0,
avatar:"https://i.pravatar.cc/150?img=45"
},

{
id:"11",
name:"Vikram Patel",
course:"B.Tech CSE",
college:"NIT Surat",
message:"What skills are required for DevOps?",
time:"Yesterday",
unread:0,
avatar:"https://i.pravatar.cc/150?img=24"
},

{
id:"12",
name:"Karthik Rao",
course:"B.Tech AI",
college:"VIT Vellore",
message:"How do I prepare for React interviews?",
time:"2 days ago",
unread:0,
avatar:"https://i.pravatar.cc/150?img=14"
}

]


const EmployeeMessages = ({navigation}) => {

const renderItem = ({item}) => (

<TouchableOpacity style={styles.card} onPress={()=>navigation.navigate("EmployeeChatScreen",{employee:item})}>

<Image source={{uri:item.avatar}} style={styles.avatar}/>

<View style={{flex:1}}>

<Text style={styles.name}>{item.name}</Text>
<Text style={styles.message}>{item.message}</Text>

</View>

<Icon name="chevron-forward-outline" size={20} color="#94A3B8"/>

</TouchableOpacity>

)


return(

<SafeAreaView style={styles.container}>

<StatusBar barStyle="light-content" translucent backgroundColor="transparent"/>

<LinearGradient
colors={['#0F172A','#2563EB','#F97316']}
style={styles.header}
>

<Text style={styles.headerTitle}>
 Messages
</Text>


</LinearGradient>


<FlatList
data={messages}
keyExtractor={(item)=>item.id}
renderItem={renderItem}
contentContainerStyle={{padding:16}}
/>

</SafeAreaView>

)

}

export default EmployeeMessages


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

message:{fontSize:12,color:"#64748B"}

})