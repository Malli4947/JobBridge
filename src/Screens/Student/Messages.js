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
   STATIC CHAT DATA
========================== */

const messages = [

{
id:"1",
name:"Rahul Sharma",
role:"Frontend Developer",
company:"Google",
lastMessage:"Hi! I saw your interest in frontend development.",
time:"2 min",
unread:2,
avatar:"https://i.pravatar.cc/150?img=11"
},

{
id:"2",
name:"Priya Menon",
role:"Backend Developer",
company:"Amazon",
lastMessage:"Sure, I can guide you for backend roadmap.",
time:"10 min",
unread:0,
avatar:"https://i.pravatar.cc/150?img=5"
},

{
id:"3",
name:"Arjun Patel",
role:"React Native Developer",
company:"Swiggy",
lastMessage:"Your React Native project looks good!",
time:"30 min",
unread:1,
avatar:"https://i.pravatar.cc/150?img=15"
},

{
id:"4",
name:"Meera Pillai",
role:"Product Designer",
company:"Figma",
lastMessage:"Start building UI case studies.",
time:"1 hr",
unread:0,
avatar:"https://i.pravatar.cc/150?img=32"
},

{
id:"5",
name:"Nikhil Verma",
role:"Data Scientist",
company:"Microsoft",
lastMessage:"Learn Python and statistics first.",
time:"2 hr",
unread:3,
avatar:"https://i.pravatar.cc/150?img=20"
}

]



/* ==========================
   COMPONENT
========================== */

const Messages = ({navigation}) => {


const renderItem = ({item}) => {

return(

<TouchableOpacity
style={styles.card}
onPress={()=>navigation.navigate("ChatScreen",{employee:item})}
>

<Image
source={{uri:item.avatar}}
style={styles.avatar}
/>


<View style={styles.content}>

<View style={styles.topRow}>

<Text style={styles.name}>
{item.name}
</Text>

<Text style={styles.time}>
{item.time}
</Text>

</View>


<Text style={styles.role}>
{item.role} • {item.company}
</Text>


<Text style={styles.message}>
{item.lastMessage}
</Text>

</View>


{item.unread>0 &&(

<View style={styles.unreadBadge}>
<Text style={styles.unreadText}>
{item.unread}
</Text>
</View>

)}

</TouchableOpacity>

)

}



return(

<SafeAreaView style={styles.container}>

<StatusBar barStyle="light-content" translucent backgroundColor="transparent"/>


{/* HEADER */}

<LinearGradient
colors={['#0F172A','#2563EB','#F97316']}
style={styles.header}
>

<Text style={styles.headerTitle}>
Messages
</Text>

<Text style={styles.headerSubtitle}>
Chat with professionals
</Text>

</LinearGradient>



{/* CHAT LIST */}

<FlatList
data={messages}
keyExtractor={(item)=>item.id}
renderItem={renderItem}
contentContainerStyle={styles.list}
/>


</SafeAreaView>

)

}

export default Messages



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
flexDirection:"row",
alignItems:"center",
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



avatar:{
width:55,
height:55,
borderRadius:28,
marginRight:12
},



content:{
flex:1
},



topRow:{
flexDirection:"row",
justifyContent:"space-between"
},



name:{
fontSize:14,
fontWeight:"700",
color:"#0F172A"
},

time:{
fontSize:11,
color:"#94A3B8"
},



role:{
fontSize:12,
color:"#64748B",
marginTop:2
},



message:{
fontSize:13,
color:"#475569",
marginTop:4
},



unreadBadge:{
backgroundColor:"#2563EB",
minWidth:20,
height:20,
borderRadius:10,
alignItems:"center",
justifyContent:"center",
paddingHorizontal:5
},

unreadText:{
color:"#fff",
fontSize:11,
fontWeight:"700"
}

})